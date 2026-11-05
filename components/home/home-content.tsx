import Image from "next/image";
import { coupons, news, shops } from "@/lib/home-data";
import { HomeShowcase } from "@/components/home/home-showcase";

export function HomeContent() {
  const featured = shops.slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 pb-12">
      <section className="grid gap-3 lg:grid-cols-[1.75fr_1fr]">
        <article className="relative min-h-[300px] overflow-hidden rounded-md text-white">
          <Image
            src="/banners/hero.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 760px, 100vw"
            className="object-cover object-[78%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
          <div className="relative px-8 py-8">
            <p className="text-sm font-medium text-white/80">11.5 – 11.12</p>
            <h1 className="mt-3 max-w-md text-4xl font-black tracking-tight sm:text-5xl">
              Нээлтийн
              <span className="mt-1 block text-[#fde68a]">20% хүртэл</span>
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/85">
              Бүртгэлтэй дэлгүүрүүдийн сонгосон бараа нэг нүүрнээс. Дэлгүүр бүр өөрийн нэр, үнэ, нөөцтэй.
            </p>
            <ul className="mt-6 flex items-center gap-2">
              {featured.map((shop) => (
                <li
                  key={shop.slug}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/30 text-xs font-bold"
                  style={{ backgroundColor: shop.color }}
                  title={shop.name}
                >
                  {shop.mark}
                </li>
              ))}
              <li className="text-xs text-white/80">+{shops.length - featured.length} дэлгүүр</li>
            </ul>
          </div>
        </article>

        <div className="grid gap-3">
          <article className="flex min-h-[144px] flex-col justify-between rounded-md bg-[#e8f2ff] px-5 py-4 text-[#163a63]">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#2563eb]">ШИНЭ ХЭРЭГЛЭГЧ</p>
              <h2 className="mt-1 text-xl font-bold">2 минутад танилцаарай</h2>
              <p className="mt-1 text-sm text-[#3d5f86]">Дэлгүүр сонгох, хайх, сагслах алхам.</p>
            </div>
            <span className="text-sm font-semibold">Хөтөч үзэх</span>
          </article>
          <article className="flex min-h-[144px] flex-col justify-between rounded-md bg-[#fff1e8] px-5 py-4 text-[#7a3412]">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#ff6a00]">ОНЦЛОХ</p>
              <h2 className="mt-1 text-xl font-bold">Энэ долоо хоногийн сонголт</h2>
              <p className="mt-1 text-sm text-[#9a5833]">Бүртгэлтэй дэлгүүрүүдийн шинэ орлого.</p>
            </div>
            <span className="text-sm font-semibold">Бараа үзэх</span>
          </article>
        </div>
      </section>

      <section className="mt-3 grid gap-3 lg:grid-cols-[1.75fr_1fr]">
        <article className="rounded-md border border-[#ffe0c2] bg-[#fff8f3] p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#c2410c]">Купоны төв</h2>
            <button type="button" className="text-xs font-semibold text-[#888] hover:text-[#ff6a00]">
              Бүгд
            </button>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {coupons.map((coupon) => (
              <div
                key={coupon.title}
                className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-[#fdba74] bg-white px-4 py-3"
              >
                <div>
                  <p className="text-xl font-black text-[#ea580c]">{coupon.value}</p>
                  <p className="text-sm font-medium text-[#333]">{coupon.title}</p>
                  <p className="text-xs text-[#888]">{coupon.detail}</p>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-full bg-[#ff6a00] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#e45f00]"
                >
                  Авах
                </button>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-md border border-[#eee] bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Шинэ мэдээ</h2>
            <button type="button" className="text-xs font-semibold text-[#888] hover:text-[#ff6a00]">
              Цааш
            </button>
          </div>
          <ul className="mt-2">
            {news.map((item) => (
              <li key={item.title} className="flex items-start gap-3 border-b border-[#f2f2f2] py-2.5 text-sm last:border-0">
                <time className="w-10 shrink-0 pt-0.5 text-xs text-[#999]">{item.date}</time>
                {item.fresh ? (
                  <span className="mt-0.5 shrink-0 rounded bg-[#ff6a00] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    Шинэ
                  </span>
                ) : (
                  <span className="mt-0.5 shrink-0 rounded bg-[#eee] px-1.5 py-0.5 text-[10px] font-bold text-[#777]">
                    Мэдээ
                  </span>
                )}
                <p className="leading-5 text-[#333]">{item.title}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <HomeShowcase />

      <section className="relative mt-8 h-44 overflow-hidden rounded-md text-white sm:h-52">
        <Image
          src="/banners/bottom.jpg"
          alt=""
          fill
          sizes="1200px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative flex h-full items-center justify-center px-6 text-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-white/80">LYB</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Бүртгэлтэй дэлгүүрүүд нэг дор</h2>
            <p className="mt-2 text-sm text-white/85">Нэг нүүрнээс дэлгүүр, брэнд, онцгой бараагаа үзээрэй.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
