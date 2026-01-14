/**
 * Simple logger utility
 */
export class Logger {
  static info(message, data = null) {
    console.log(`[INFO] ${message}`);
    if (data) {
      console.log(JSON.stringify(data, null, 2));
    }
  }

  static success(message, data = null) {
    console.log(`[SUCCESS] ✓ ${message}`);
    if (data) {
      console.log(JSON.stringify(data, null, 2));
    }
  }

  static error(message, error = null) {
    console.error(`[ERROR] ✗ ${message}`);
    if (error) {
      if (typeof error === 'string') {
        console.error(error);
      } else {
        console.error(JSON.stringify(error, null, 2));
      }
    }
  }

  static warn(message, data = null) {
    console.warn(`[WARN] ⚠ ${message}`);
    if (data) {
      console.warn(JSON.stringify(data, null, 2));
    }
  }

  static debug(message, data = null) {
    if (process.env.DEBUG === 'true') {
      console.log(`[DEBUG] ${message}`);
      if (data) {
        console.log(JSON.stringify(data, null, 2));
      }
    }
  }

  static separator() {
    console.log('─'.repeat(60));
  }

  static header(title) {
    this.separator();
    console.log(`  ${title}`);
    this.separator();
  }
}

export default Logger;
