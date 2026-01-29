import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/features/home/HeroSection';
import RoomGrid from '@/components/features/home/RoomGrid';
import FeatureSection from '@/components/features/home/FeatureSection';

// Sample room data
const rooms = [
  {
    id: 1,
    title: '渋谷の静かなアパートメント',
    price: 66,
    roomType: '個室',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
  },
  {
    id: 2,
    title: '新宿の眺めの良いマンション',
    price: 85,
    roomType: 'まるまる貸切',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
  },
  {
    id: 3,
    title: '浅草の伝統的な和室',
    price: 45,
    roomType: '個室',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400',
  },
  {
    id: 4,
    title: '六本木のモダンスタジオ',
    price: 120,
    roomType: 'まるまる貸切',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
  },
  {
    id: 5,
    title: '下北沢のアーティストロフト',
    price: 55,
    roomType: 'シェアルーム',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400',
  },
  {
    id: 6,
    title: '代官山のデザイナーズ',
    price: 95,
    roomType: 'まるまる貸切',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400',
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <RoomGrid rooms={rooms} />
        <FeatureSection />
      </main>
      <Footer />
    </>
  );
}
