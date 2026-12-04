import {beforeAll, afterAll, beforeEach, afterEach} from 'vitest';
import puppeteer from 'puppeteer';
import path from 'path';
import express from 'express';
import http from 'http';

import 'dotenv/config';
import backend from '../../backend/src/app.js';

export const MOLLY = {
  'username': 'molly@books.com',
  'password': 'mollymember',
};

export const IVAN = {
  'username': 'ivan@books.com',
  'password': 'ivaninvalid',
};

let frontend;
export let browser;
export let page;

beforeAll(() => {
  backend.listen(3010, () => {
    console.log('Backend running at http://localhost:3010');
  });
  frontend = http.createServer(
      express()
          .use('/assets', express.static(
              path.join(__dirname, '..', '..', 'frontend', 'dist', 'assets')))
          .get(/.*/, function(req, res) {
            res.sendFile('index.html',
                {root: path.join(__dirname, '..', '..', 'frontend', 'dist')});
          }),
  );
  frontend.listen(3000, () => {
    console.log('Frontend running at http://localhost:3000');
  });
});

afterAll(async () => {
  backend.close();
  await frontend.close();
  setImmediate(function() {
    frontend.emit('close');
  });
});

beforeEach(async () => {
  browser = await puppeteer.launch({
    headless: true,
  });
  page = await browser.newPage();
  await page.goto('http://localhost:3000');
  page.on('console', (msg) => console.log(msg.text()));
});

afterEach(async () => {
  const childProcess = browser.process();
  if (childProcess) {
    await childProcess.kill(9);
  }
});

export const login = async (user) => {
  await page.type('input[type="text"]', user['username']);
  await page.type('input[type="password"]', user['password']);
  await page.click('button[aria-label="Login"]');
  await page.waitForResponse((res) =>
    res.url().endsWith('/api/v0/login') &&
    res.request().method() === 'POST',
  );
};
