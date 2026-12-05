import Image from 'next/image'
import { profile } from '@/data/profile'

export function Portrait() {
  return <Image className="hero-portrait" src={profile.portrait} alt="Mulu Girmay" width={660} height={825} priority />
}
