
import { Injectable, OnModuleInit } from '@nestjs/common';
import Database = require('better-sqlite3');

@Injectable()
export class DatabaseService implements OnModuleInit {
  private db: Database.Database;

  onModuleInit() {
    this.db = new Database('dota.db');
    this.init();
  }

  private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS heroes (
        id INTEGER PRIMARY KEY,
        remote_id INTEGER UNIQUE,
        name TEXT,
        attribute TEXT,
        attack_type TEXT,
        img_url TEXT,
        roles_json TEXT,
        updated_at INTEGER
      );
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY,
        remote_id INTEGER UNIQUE,
        name TEXT,
        cost INTEGER,
        description TEXT,
        img_url TEXT,
        updated_at INTEGER
      );
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE,
        password TEXT,
        steamId TEXT UNIQUE,
        username TEXT,
        avatar TEXT,
        isAdmin INTEGER,
        isVerified INTEGER,
        securityQuestion TEXT,
        securityAnswer TEXT
      );
    `);
  }

  getUsers(): any[] {
    return this.db.prepare('SELECT * FROM users').all();
  }

  saveUser(user: any) {
    const stmt = this.db.prepare(`
      INSERT INTO users (id, email, password, steamId, username, avatar, isAdmin, isVerified, securityQuestion, securityAnswer)
      VALUES (@id, @email, @password, @steamId, @username, @avatar, @isAdmin, @isVerified, @securityQuestion, @securityAnswer)
      ON CONFLICT(email) DO UPDATE SET
        password = @password,
        steamId = @steamId,
        username = @username,
        avatar = @avatar,
        isVerified = @isVerified,
        securityQuestion = @securityQuestion,
        securityAnswer = @securityAnswer
    `);
    stmt.run(user);
  }

  updateUserPassword(email: string, newPass: string) {
    this.db.prepare('UPDATE users SET password = ? WHERE email = ?').run(newPass, email);
  }

  deleteUser(email: string) {
    this.db.prepare('DELETE FROM users WHERE email = ?').run(email);
  }

  getHeroes() {
    return this.db.prepare('SELECT * FROM heroes').all();
  }

  saveHeroes(heroes: any[]) {
    const insert = this.db.prepare(`
      INSERT INTO heroes (remote_id, name, attribute, attack_type, img_url, roles_json, updated_at)
      VALUES (@remote_id, @name, @attribute, @attack_type, @img_url, @roles_json, @updated_at)
      ON CONFLICT(remote_id) DO UPDATE SET
        name = @name,
        attribute = @attribute,
        attack_type = @attack_type,
        img_url = @img_url,
        roles_json = @roles_json,
        updated_at = @updated_at
    `);
    this.db.transaction((heroes) => {
      for (const hero of heroes) insert.run(hero);
    })(heroes);
  }

  getItems() {
    return this.db.prepare('SELECT * FROM items').all();
  }

  saveItems(items: any[]) {
    const insert = this.db.prepare(`
      INSERT INTO items (remote_id, name, cost, description, img_url, updated_at)
      VALUES (@remote_id, @name, @cost, @description, @img_url, @updated_at)
      ON CONFLICT(remote_id) DO UPDATE SET
        name = @name,
        cost = @cost,
        description = @description,
        img_url = @img_url,
        updated_at = @updated_at
    `);
    this.db.transaction((items) => {
      for (const item of items) insert.run(item);
    })(items);
  }

  getLastUpdated(table: 'heroes' | 'items'): number | null {
    const row = this.db
      .prepare(`SELECT MAX(updated_at) as last_update FROM ${table}`)
      .get() as { last_update: number };
    return row ? row.last_update : null;
  }
}
