import { PlayCircle, ExternalLink } from 'lucide-react'
import { videos } from '@/data/videos'

/**
 * Curated nutrition videos hub on /blog.
 * Auto-hides cleanly (returns null) while data/videos.js is empty.
 */
export default function VideosSection() {
  if (!Array.isArray(videos) || videos.length === 0) return null

  return (
    <section aria-label="Nutrition education videos" className="mt-16 pt-12 border-t border-slate-200">
      <div className="mb-8">
        <span className="inline-block px-3.5 py-1 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-3">
          Videos
        </span>
        <h2 className="font-serif text-3xl font-bold text-slate-900">
          Clinical Nutrition Videos
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Practical nutrition explainers and myth-busting talks by Neeti Kayastha.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {videos.map(video => (
          <article
            key={video.id}
            className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs flex flex-col"
          >
            {video.youtubeId ? (
              <div className="aspect-video bg-slate-900">
                <iframe
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="p-6 bg-sage-50 flex items-center gap-3 text-sage-800">
                <PlayCircle className="w-8 h-8 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {video.topic || 'Nutrition Video'}
                </span>
              </div>
            )}

            <div className="p-6 flex-1 flex flex-col justify-between gap-3">
              <div>
                {video.topic && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium mb-2">
                    {video.topic}
                    {video.duration ? ` · ${video.duration}` : ''}
                  </span>
                )}
                <h3 className="font-serif text-lg font-bold text-slate-900">{video.title}</h3>
                {video.description && (
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1.5">
                    {video.description}
                  </p>
                )}
              </div>

              {video.externalUrl && (
                <a
                  href={video.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 hover:text-sage-800"
                >
                  Watch video
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
