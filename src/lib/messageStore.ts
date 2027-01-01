import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface CreateMessageInput {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export type StorageMode = "redis" | "local" | "unconfigured";

const REDIS_HASH_KEY = "ozcicekler:messages";
const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_MESSAGES_FILE = path.join(LOCAL_DATA_DIR, "messages.json");

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.KV_REST_API_TOKEN?.trim();

  if (url && token) {
    return { url, token };
  }
  return null;
}

export function getStorageMode(): StorageMode {
  if (getRedisConfig()) {
    return "redis";
  }
  if (process.env.VERCEL === "1") {
    return "unconfigured";
  }
  return "local";
}

async function redisCommand<T>(command: unknown[]): Promise<T> {
  const config = getRedisConfig();
  if (!config) {
    throw new Error(
      "Veritabanı yapılandırılmadı. Vercel panelinden Storage -> Upstash Redis bağlayın."
    );
  }

  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Redis isteği başarısız oldu (${response.status}).`);
  }

  const data = (await response.json()) as { result?: T; error?: string };
  if (data.error) {
    throw new Error(`Redis hatası: ${data.error}`);
  }
  return data.result as T;
}

function assertWritableStorage(): StorageMode {
  const mode = getStorageMode();
  if (mode === "unconfigured") {
    throw new Error(
      "Veritabanı yapılandırılmadı. Vercel panelinden Storage -> Upstash Redis bağlayın."
    );
  }
  return mode;
}

async function readLocalMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(LOCAL_MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ContactMessage[];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return [];
    throw err;
  }
}

async function writeLocalMessages(messages: ContactMessage[]): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(
    LOCAL_MESSAGES_FILE,
    JSON.stringify(messages, null, 2),
    "utf8"
  );
}

function sortDescending(messages: ContactMessage[]): ContactMessage[] {
  return [...messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listMessages(): Promise<ContactMessage[]> {
  const mode = assertWritableStorage();

  if (mode === "redis") {
    const raw = await redisCommand<string[] | Record<string, string> | null>([
      "HGETALL",
      REDIS_HASH_KEY,
    ]);

    if (!raw) return [];

    const serializedValues: string[] = [];
    if (Array.isArray(raw)) {
      for (let i = 1; i < raw.length; i += 2) {
        if (typeof raw[i] === "string") {
          serializedValues.push(raw[i]);
        }
      }
    } else if (typeof raw === "object") {
      for (const value of Object.values(raw)) {
        if (typeof value === "string") {
          serializedValues.push(value);
        }
      }
    }

    const messages: ContactMessage[] = [];
    for (const entry of serializedValues) {
      try {
        const parsed = JSON.parse(entry) as ContactMessage;
        if (parsed && typeof parsed.id === "string") {
          messages.push(parsed);
        }
      } catch {
        // Skip malformed entries
      }
    }

    return sortDescending(messages);
  }

  const localMessages = await readLocalMessages();
  return sortDescending(localMessages);
}

export async function createMessage(
  input: CreateMessageInput
): Promise<ContactMessage> {
  const mode = assertWritableStorage();

  const newMessage: ContactMessage = {
    id: crypto.randomUUID(),
    name: input.name,
    phone: input.phone,
    email: input.email,
    subject: input.subject,
    message: input.message,
    createdAt: new Date().toISOString(),
    read: false,
  };

  if (mode === "redis") {
    await redisCommand([
      "HSET",
      REDIS_HASH_KEY,
      newMessage.id,
      JSON.stringify(newMessage),
    ]);
    return newMessage;
  }

  const existing = await readLocalMessages();
  existing.unshift(newMessage);
  await writeLocalMessages(existing);
  return newMessage;
}

export async function toggleMessageRead(
  id: string,
  read: boolean
): Promise<ContactMessage | null> {
  const mode = assertWritableStorage();

  if (mode === "redis") {
    const raw = await redisCommand<string | null>([
      "HGET",
      REDIS_HASH_KEY,
      id,
    ]);
    if (!raw) return null;

    const current = JSON.parse(raw) as ContactMessage;
    const updated: ContactMessage = { ...current, read };
    await redisCommand([
      "HSET",
      REDIS_HASH_KEY,
      id,
      JSON.stringify(updated),
    ]);
    return updated;
  }

  const existing = await readLocalMessages();
  const idx = existing.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  const updated: ContactMessage = { ...existing[idx], read };
  existing[idx] = updated;
  await writeLocalMessages(existing);
  return updated;
}

export async function deleteMessage(id: string): Promise<boolean> {
  const mode = assertWritableStorage();

  if (mode === "redis") {
    const deletedCount = await redisCommand<number>([
      "HDEL",
      REDIS_HASH_KEY,
      id,
    ]);
    return Number(deletedCount) > 0;
  }

  const existing = await readLocalMessages();
  const next = existing.filter((item) => item.id !== id);
  if (next.length === existing.length) return false;

  await writeLocalMessages(next);
  return true;
}
