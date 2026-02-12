import site from '@/content/site.json';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 py-10">
      <div className="container-shell grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-xl font-semibold">Ready to book Kris Raves?</p>
          <a href={`mailto:${site.bookingEmail}`} className="mt-3 inline-block rounded bg-brand-500 px-4 py-2 font-semibold hover:bg-brand-700">
            Book for your event
          </a>
        </div>
        <div>
          <p className="font-semibold">Socials</p>
          <div className="mt-2 flex flex-wrap gap-4 text-slate-300">
            <a href={site.socials.instagram}>Instagram</a>
            <a href={site.socials.youtube}>YouTube</a>
            <a href={site.socials.tiktok}>TikTok</a>
            <a href={site.socials.x}>X</a>
            <a href={site.socials.facebook}>Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
