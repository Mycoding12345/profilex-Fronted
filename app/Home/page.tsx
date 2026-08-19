// D:\profilex\profilex-fe\app\Home\page.tsx
import Header from "@/components/Home/Header";
import HomeContent from "@/components/Home/HomeContent";
// import Footer from "@/components/Layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HomeContent />
      </main>
      {/* <Footer /> */}
    </div>
  );
}