export default async function handler(req, res) {

  if (req.method !== 'POST') {
    return res.status(200).send('OK');
  }

  try {
    const body = req.body;

    if (!body.events || body.events.length === 0) {
      return res.status(200).send('OK');
    }

    for (const ev of body.events) {
      if (ev.source && ev.source.userId) {

        const userId = ev.source.userId;

        await fetch("https://script.google.com/macros/s/AKfycbyuzJoUdpWtuiGfO2uz9LFVpixe9CMgQHPms7Yr35epfzS1lObcJrrd9CKIE-RXpKoq/exec", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userId: userId
          })
        });
      }
    }

    return res.status(200).send('OK');

  } catch (e) {
    return res.status(200).send('ERROR');
  }
}
