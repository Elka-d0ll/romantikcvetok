import type { Metadata } from "next";
import { Header } from "@/shared/components/shared";

// для SEO
export const metadata: Metadata = {
  title: "Romantic | Главная",
  description: "Магазин цветов Романтик с бесплатной доставкой по городу Альметьевск. В нашем интернет-магазине Romantic Cvetok вы найдете самые красивые и свежие цветы для любого случая! Мы предлагаем широкий выбор букетов и композиций, созданные профессиональными флористами. Заказывайте онлайн и наслаждайтесь быстрой и надежной доставкой. Пусть ваши близкие почувствуют вашу заботу и внимание с каждым цветком! #цветы #интернетмагазин #подарок #букеты #доставка",
};

export default function HomeLayout({
  children,
  modal
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen">
      <Header />
      {children}
      {modal}
    </main>
  );
}
