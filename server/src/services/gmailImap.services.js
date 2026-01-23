import Imap from "imap";
import { simpleParser } from "mailparser";
import { Email } from "../models/email.model.js";

export const startGmailIngestion = () => {
  const imap = new Imap({
    user: process.env.GMAIL_USER,
    password: process.env.GMAIL_APP_PASSWORD,
    host: "imap.gmail.com",
    port: 993,
    tls: true,
    tlsOptions: { rejectUnauthorized: false },
  });

  function openInbox(cb) {
    imap.openBox("INBOX", false, cb);
  }

  imap.once("ready", () => {
    openInbox((err, box) => {
      if (err) throw err;

      imap.search(["UNSEEN"], (err, results) => {
        if (err) throw err;

        if (!results || results.length === 0) {
          console.log("No new emails to parse");
          imap.end();
          return;
        }

        const fetcher = imap.fetch(results, { bodies: "" });

        fetcher.on("message", (msg) => {
          let buffer = "";

          msg.on("body", (stream) => {
            stream.on("data", (chunk) => {
              buffer += chunk.toString("utf8");
            });
          });

          msg.once("end", async () => {
            try {
              const parsed = await simpleParser(buffer);

              const emailData = {
                subject: parsed.subject?.trim() || "(No Subject)",
                body:
                  parsed.text ||
                  parsed.textAsHtml ||
                  parsed.html ||
                  "(No readable content)",
                sender: parsed.from?.value?.[0]?.address || "unknown",
                receivedAt: parsed.date || new Date(),
              };

              await Email.create(emailData);
            } catch (error) {
              console.error("Email parsing error:", error.message);
            }
          });

          msg.once("attributes", (attrs) => {
            imap.addFlags(attrs.uid, ["\\Seen"], () => {});
          });
        });

        fetcher.once("end", () => {
          console.log("Email ingestion completed");
          imap.end();
        });
      });
    });
  });

  imap.once("error", (err) => {
    console.error("IMAP Error:", err);
  });

  imap.connect();
};
