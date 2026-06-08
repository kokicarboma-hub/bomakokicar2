import os
import asyncio
import httpx
import logging

WEB3FORMS_KEY = os.environ.get("WEB3FORMS_KEY", "")
ORDER_EMAIL = os.environ.get("ORDER_EMAIL", "")

logger = logging.getLogger(__name__)


def _format_order_email(order: dict) -> str:
    cust = order["customer"]
    items_text = "\n".join(
        [
            f"  - {i['name']} ({i['quantity']} × {i['price']} din/{i['unit']}) = {i['quantity'] * i['price']} din"
            for i in order["items"]
        ]
    )
    return (
        f"NOVA PORUDŽBINA #{order['id'][:8].upper()}\n"
        f"=========================================\n\n"
        f"KUPAC:\n"
        f"  Ime: {cust['name']}\n"
        f"  Telefon: {cust['phone']}\n"
        f"  Email: {cust.get('email') or '-'}\n\n"
        f"ADRESA:\n"
        f"  {cust['address']}\n"
        f"  {cust['city']}\n\n"
        f"PROIZVODI:\n{items_text}\n\n"
        f"UKUPNO: {order['total']} RSD\n"
        f"NAČIN PLAĆANJA: {order['payment'].upper()}\n\n"
        f"NAPOMENA: {cust.get('note') or '-'}\n\n"
        f"Vreme: {order['created_at']}\n"
    )


async def send_order_email(order: dict):
    """Send order notification email via Web3Forms. Runs in background."""
    if not WEB3FORMS_KEY:
        logger.warning("WEB3FORMS_KEY not set, skipping email")
        return

    payload = {
        "access_key": WEB3FORMS_KEY,
        "subject": f"Nova porudžbina od {order['customer']['name']} — {order['total']} RSD",
        "from_name": "Boma Kokičar Sajt",
        "email": order["customer"].get("email") or ORDER_EMAIL,
        "name": order["customer"]["name"],
        "phone": order["customer"]["phone"],
        "message": _format_order_email(order),
        # Web3forms supports to_email to override default if account allows
        "to_email": ORDER_EMAIL,
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            r = await client.post("https://api.web3forms.com/submit", json=payload)
            if r.status_code == 200:
                logger.info(f"Order email sent for order {order['id']}")
            else:
                logger.error(f"Web3Forms returned {r.status_code}: {r.text}")
    except Exception as e:
        logger.exception(f"Failed to send order email: {e}")
