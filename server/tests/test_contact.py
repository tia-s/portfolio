import os
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

import main


class ContactEndpointTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(main.app)
        self.payload = {
            "name": "Alex Example",
            "email": "alex@example.com",
            "message": "I'd love to talk about a project.",
        }

    def test_sends_message_to_owner_and_sets_reply_to_sender(self):
        smtp_config = {
            "SMTP_HOST": "smtp.example.com",
            "SMTP_PORT": "587",
            "SMTP_USERNAME": "sender@example.com",
            "SMTP_PASSWORD": "test-password",
            "SMTP_FROM_EMAIL": "sender@example.com",
            "SMTP_USE_SSL": "false",
        }
        with patch.dict(os.environ, smtp_config), patch("main.smtplib.SMTP") as smtp:
            response = self.client.post("/contact", json=self.payload)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"ok": True})
        smtp.assert_called_once_with("smtp.example.com", 587, timeout=15)
        server = smtp.return_value.__enter__.return_value
        server.starttls.assert_called_once()
        email = server.send_message.call_args.args[0]
        self.assertEqual(email["To"], "tiakristensalmon@gmail.com")
        self.assertEqual(email["Reply-To"], "alex@example.com")
        self.assertIn("Alex Example", email.get_content())
        self.assertIn("I'd love to talk about a project.", email.get_content())

    def test_rejects_invalid_email(self):
        response = self.client.post(
            "/contact",
            json={**self.payload, "email": "not-an-email"},
        )

        self.assertEqual(response.status_code, 422)

    def test_reports_missing_smtp_configuration(self):
        smtp_keys = (
            "SMTP_HOST",
            "SMTP_USERNAME",
            "SMTP_PASSWORD",
            "SMTP_FROM_EMAIL",
        )
        with patch.dict(os.environ):
            for key in smtp_keys:
                os.environ.pop(key, None)
            response = self.client.post("/contact", json=self.payload)

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json()["detail"], "contact_unavailable")


if __name__ == "__main__":
    unittest.main()
