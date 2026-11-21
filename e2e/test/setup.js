import {beforeAll, afterAll, beforeEach, afterEach} from 'vitest';
import puppeteer from 'puppeteer';
import path from 'path';
import express from 'express';
import http from 'http';

import 'dotenv/config';
import backend from '../../backend/src/app.js';

export let frontend;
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
          .get('/', function(req, res) {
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
});

afterEach(async () => {
  const childProcess = browser.process();
  if (childProcess) {
    await childProcess.kill(9);
  }
});

export const login = async () => {
  await page.type('input[type="text"]', 'fboarer0');
  await page.type('input[type="password"]', 'vQ9?ElQj(');
  await page.click('button[aria-label="Login"]');
};
