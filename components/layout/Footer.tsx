import { profile } from '@/data/profile'

export function Footer() {
  return <footer className="site-footer">© {new Date().getFullYear()} {profile.fullName} · {profile.location}</footer>
}
