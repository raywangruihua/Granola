import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const KEY = crypto.randomBytes(32);
const SECRET = process.env.SECRET;

const CRYPT_ALGORITHM = 'aes-256-gcm';
const JWT_ALGORITHM = 'HS256';

/**
 * Encrypts text
 * @param {string} text text
 * @returns {object} no clue
 */
function encrypt(text) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(CRYPT_ALGORITHM, Buffer.from(KEY), iv);
  let encrypted = cipher.update(text, 'utf-8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag();
  return {
    iv: iv.toString('hex'),
    encryptedData: encrypted,
    authTag: authTag.toString('hex'),
  };
}

/**
 * Encrypt and sign data
 * @param {object} data data
 * @returns {object} signed and encrypted ata
 */
export function sign(data) {
  const hash = encrypt(JSON.stringify(data));
  return jwt.sign(
      hash, SECRET, {
        expiresIn: '30m',
        algorithm: JWT_ALGORITHM,
      });
}
