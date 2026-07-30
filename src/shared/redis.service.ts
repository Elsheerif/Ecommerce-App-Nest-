import { Injectable } from '@nestjs/common';

type RedisValue = {
  value: string;
  expiresAt?: number;
};

@Injectable()
export class RedisService {
  private readonly store = new Map<string, RedisValue>();

  async set(key: string, value: string, ttlInSeconds?: number) {
    this.store.set(key, {
      value,
      expiresAt: ttlInSeconds ? Date.now() + ttlInSeconds * 1000 : undefined,
    });

    return 'OK';
  }

  async get(key: string) {
    const item = this.store.get(key);

    if (!item) {
      return null;
    }

    if (item.expiresAt && item.expiresAt < Date.now()) {
      this.store.delete(key);
      return null;
    }

    return item.value;
  }

  async del(key: string) {
    return this.store.delete(key);
  }
}
