import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const KEY = crypto.randomBytes(32);
const SECRET = process.env.SECRET;

const CRYPT_ALGORITHM = 'aes-256-gcm';
const JWT_ALGORITHM = 'HS256';

/**
 * Encrypts text
 * @param {string} text text
 * @returns {object} encrypted data object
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
 * Decrypts hash
 * @param {string} hash hash
 * @returns {string} decrypted hash
 */
function decrypt(hash) {
  const decipher = crypto.createDecipheriv(
      CRYPT_ALGORITHM, Buffer.from(KEY), Buffer.from(hash.iv, 'hex'));
  decipher.setAuthTag(Buffer.from(hash.authTag, 'hex'));
  let decrypted = decipher.update(hash.encryptedData, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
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

/**
 * Verify JWT token and return decrypted data if valid
 * @param {string} token JWT token
 * @returns {object} data object
 */
export function verify(token) {
  let data;
  jwt.verify(token, SECRET, (err, plain) => {
    if (err) {
      throw err;
    }
    data = plain;
    delete data.iat;
    delete data.exp;
  });
  return JSON.parse(decrypt(data));
};
