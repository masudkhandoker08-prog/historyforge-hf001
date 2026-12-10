import asyncio
import os
import edge_tts

TEXT = """Every night, a little boy called his dad.
He never asked for toys. He never asked for money.
He only wanted to hear his father's voice.
But every night, the answer was the same.
I'm busy. I'll call you later.
So the boy kept waiting. And kept calling.
Until one night, the phone stayed silent.
When his father finally came home, he found a letter.
It said: I didn't need you to buy me anything.
I just wanted you to call me first.
His hands began to shake.
He called his son.
Once. Then again.
But nobody answered.
Some calls can wait. Some moments cannot.
Call the people you love... before they stop calling."""

async def main():
    os.makedirs('public', exist_ok=True)
    communicate = edge_tts.Communicate(TEXT, "en-US-GuyNeural", rate="-4%", volume="+0%")
    await communicate.save("public/last-phone-call-voiceover.mp3")

asyncio.run(main())
