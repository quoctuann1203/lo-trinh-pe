'use client';

import { useState } from 'react';
import type { Video } from '@/content/types';

/** Ảnh thu nhỏ không tải được thì ẩn đi, để lại nền tối thay vì biểu tượng ảnh hỏng. */
const hideBroken = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.visibility = 'hidden';
};

/** 75 → "1:15", 3725 → "1:02:05". */
export function clock(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** 0.4 → "1 phút", 6.6 → "7 phút". */
export const duration = (minutes: number) => `${Math.max(1, Math.round(minutes))} phút`;

/** Một video có thể xuất hiện hai lần với hai đoạn khác nhau, nên khoá phải gồm cả đoạn. */
const keyOf = (v: Video) => `${v.id}-${v.start ?? ''}-${v.end ?? ''}`;

/** Dòng tóm tắt trên trình phát: "2 video giải thích, tổng 9 phút · 1 video xem thêm, không bắt buộc". */
export function summary(videos: Video[]): string {
  const short = videos.filter((v) => v.kind === 'giai-thich');
  const long = videos.length - short.length;
  const total = short.reduce((sum, v) => sum + v.minutes, 0);
  const head = short.length === 1 ? `1 video giải thích, ${duration(total)}` : `${short.length} video giải thích, tổng ${duration(total)}`;
  return long ? `${head} · ${long} video xem thêm, không bắt buộc` : head;
}

/**
 * Trình phát kiểu "danh sách phát": một khung lớn và danh sách video bên dưới.
 * Video giải thích ngắn đứng đầu; video xem thêm dài để sau và ghi rõ là không bắt buộc.
 * Video có `start`/`end` chỉ phát đúng đoạn đó. Chỉ tải iframe YouTube khi người học bấm phát.
 */
export function VideoPlayer({ videos, note }: { videos: Video[]; note?: string | null }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const v = videos[current];
  if (!v) return null;

  const range = (v.start !== undefined ? `&start=${v.start}` : '') + (v.end !== undefined ? `&end=${v.end}` : '');
  const embed =
    `https://www.youtube-nocookie.com/embed/${v.id}` +
    `?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=en&hl=vi${range}`;
  const watch = `https://www.youtube.com/watch?v=${v.id}${v.start ? `&t=${v.start}s` : ''}`;

  return (
    <section className="player" aria-label="Video">
      <p className="player-sum">{summary(videos)}</p>
      <div className="screen">
        {playing ? (
          <iframe
            key={keyOf(v)}
            src={embed}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className="poster" onClick={() => setPlaying(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" onError={hideBroken} />
            <span className="poster-play" aria-hidden="true" />
            <span className="poster-len">{duration(v.minutes)}</span>
            <span className="sr-only">
              Phát video: {v.title}, {duration(v.minutes)}
            </span>
          </button>
        )}
      </div>
      <div className="now">
        <p className="now-tags">
          <span className={`tag ${v.kind}`}>{v.kind === 'giai-thich' ? 'Giải thích ngắn' : 'Xem thêm, không bắt buộc'}</span>
          <span className="tag len">{duration(v.minutes)}</span>
          {v.start !== undefined && v.end !== undefined && (
            <span className="tag cut">
              Đoạn {clock(v.start)}–{clock(v.end)} của video gốc
            </span>
          )}
        </p>
        <p className="now-title">{v.title}</p>
        <p className="now-src">{v.source}</p>
        <p className="now-why">{v.why}</p>
        <a className="now-link" href={watch} target="_blank" rel="noopener noreferrer">
          Mở trên YouTube nếu video không phát được
        </a>
      </div>
      {videos.length > 1 && (
        <ol className="playlist">
          {videos.map((item, i) => (
            <li key={keyOf(item)}>
              <button
                type="button"
                aria-current={i === current ? 'true' : undefined}
                onClick={() => {
                  setCurrent(i);
                  setPlaying(true);
                }}
              >
                <span className="pl-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`} alt="" loading="lazy" onError={hideBroken} />
                  <span className="pl-len">{duration(item.minutes)}</span>
                </span>
                <span>
                  <span className="pl-order">
                    {item.kind === 'giai-thich' ? `Video ${i + 1}` : `Video ${i + 1} · xem thêm, không bắt buộc`}
                  </span>
                  <span className="pl-title">{item.title}</span>
                  <span className="pl-src">{item.source}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
      {note && <p className="vnote" dangerouslySetInnerHTML={{ __html: note }} />}
    </section>
  );
}
