"use client";

import { useState, useEffect } from "react";
import "./globals.css";

// type cho đom đóm 
type Firefly = {
  id: number;
  top: number;
  left: number;
  duration: number;
};

// type cho con pet chay lung tung
type Pet = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
};

export default function GiftPage() {
  const message =
    "Một xíu thui, ráng thêm miếng nữa thoiii, lỡ không có ngày mai saoooooooo.🔥";

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [reply, setReply] = useState("");
  const [music, setMusic] = useState<string | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);
  const [fireflies, setFireflies] = useState<Firefly[]>([]);
  const icons = ["🐸","🐱","🐰","🐥","🐻","🦋"];

  useEffect(() => {
    const data: Firefly[] = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 8 + Math.random() * 10
    }));

    setFireflies(data);
  }, []);

  // typing effect
  useEffect(() => {
    if (index < message.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + message[index]);
        setIndex(index + 1);
      }, 120);

      return () => clearTimeout(timeout);
    }
  }, [index]);

  useEffect(() => {
  const data: Pet[] = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    dx: (Math.random() - 0.5) * 2, 
    dy: (Math.random() - 0.5) * 2
  }));

    setPets(data);
  }, []);

  useEffect(() => {
  const interval = setInterval(() => {
    setPets((prev) =>
      prev.map((p) => {
        let newX = p.x + p.dx * 2;
        let newY = p.y + p.dy * 2;

      
        if (newX < 0 || newX > window.innerWidth - 40) {
          p.dx *= -1;
        }
        if (newY < 0 || newY > window.innerHeight - 40) {
          p.dy *= -1;
        }

        return {
          ...p,
          x: p.x + p.dx * 2,
          y: p.y + p.dy * 2
        };
      })
    );
  }, 30);

  return () => clearInterval(interval);
}, []);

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

      <p className="typing">
        {text}
        <span className="cursor">|</span>
      </p>

      {/* lựa chọn */}
      <div className="choices">

        <button
          onClick={() => {
            setReply("Ngầu đéch, cũng xa hơn trước ròi đó🌼");
            setMusic("https://open.spotify.com/embed/track/6D94p9ASguBcYlDC0o56vx");
          }}
        >
          🌼 Nay cũng được
        </button>

        <button
          onClick={() => {
            setReply("Tưởng thế nào, lêu lêu, không có \"Giá như\" nào đâu nha 😎 nghỉ chút rồi làm tiếp nhóo");
            setMusic("https://open.spotify.com/embed/track/7mmv1yWFaRB5pacJkND3zf");
          }}
        >
          🌙 Cho mệt chúc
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

      {/* pet */}
      {pets.map((p) => (
        <div
          key={p.id}
          className="pet"
          style={{
            transform: `translate(${p.x}px, ${p.y}px)`
          }}
        >
          {icons[p.id % icons.length]}
        </div>
      ))}

      <div className="footer">
        🌾 "Sonder" mặc kệ họ nhá, mình cứ phải là đi thôi.
      </div>

    </main>
  );
}