"use client";

import { useState, useEffect } from "react";
import "./globals.css";

export default function GiftPage() {

  const message =
    "Nếu hôm nay của Cậu hơi mệt... thì hãy nghỉ một chút nhé. Mọi thứ rồi sẽ ổn thôi 🌿";

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [reply, setReply] = useState("");
  const [music, setMusic] = useState<string | null>(null);

  // tạo đom đóm
  const [fireflies] = useState(
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 8 + Math.random() * 10
    }))
  );

  // typing effect
  useEffect(() => {
    if (index < message.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + message[index]);
        setIndex(index + 1);
      }, 120);

      return () => clearTimeout(timeout);
    }
  }, [index, message]);

  return (
    <main className="container">

      {/* đom đóm */}
      <div className="fireflies">
        {fireflies.map((f) => (
          <span
            key={f.id}
            style={{
              top: `${f.top}%`,
              left: `${f.left}%`,
              animationDuration: `${f.duration}s`
            }}
          />
        ))}
      </div>

      <h1 className="title">Gửi Cậu một chút bình yên ✨</h1>

      <p className="typing">{text}</p>

      {/* lựa chọn */}
      <div className="choices">

        <button
          onClick={() => {
            setReply("Mình biết Cậu đang cố gắng rất nhiều. Cậu làm tốt lắm rồi 🌼");
            setMusic("https://open.spotify.com/embed/track/6D94p9ASguBcYlDC0o56vx");
          }}
        >
          🌼 Mình ổn
        </button>

        <button
          onClick={() => {
            setReply("Nếu hôm nay hơi mệt thì hãy nghỉ ngơi nhé, tặng cậu bài hát, chọn nó và nhắm mắt lại nhé. Ngày mai mình đi tiếp 🌙");
            setMusic("https://open.spotify.com/embed/track/7mmv1yWFaRB5pacJkND3zf");
          }}
        >
          🌙 Mình hơi mệt
        </button>

      </div>

      {/* lời động viên */}
      {reply && (
        <div className="quote">
          {reply}
        </div>
      )}

      {/* nhạc */}
      {music && (
        <iframe
          title="spotify-player"
          style={{ borderRadius: "12px", marginTop: "20px" }}
          src={music}
          width="300"
          height="80"
          allow="autoplay; clipboard-write; encrypted-media"
        />
      )}

      <div className="footer">
        🌾 Hôm nay trời vẫn đẹp mà.
      </div>

    </main>
  );
}