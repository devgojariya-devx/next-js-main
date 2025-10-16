import Image from "next/image";
import { getOptimizedImageUrl } from "@/lib/ImageOptimizer";

export default function Home() {
  let widthh = 1200;
  let height = 400;
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        
        {/* ========== HERO BANNERS ========== */}
        
        {/* Banner 1: Main Banner */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('banner.jpg', { 
            width: widthh, 
            quality: height, 
            format: 'webp' ,
          })}
          alt="Main banner"
          width={1200}
          height={400}
        />

        {/* Banner 2: Buy2 Get4 Promotion */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('Buy2_Get4_Banner_Folder_1500x500_3f2b8343a7.jpg', { 
            width: 1200, 
            quality: 85, 
            format: 'webp' 
          })}
          alt="Buy 2 Get 4 Promotion Banner"
          width={1200}
          height={400}
        />

        {/* Banner 3: Festive Desktop Banner */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('FESTIVE_2_DESKTOP_1_b578e24a74.jpg', { 
            width: 1200, 
            quality: 85, 
            format: 'webp' 
          })}
          alt="Festive desktop banner"
          width={1200}
          height={400}
        />

        {/* ========== BRAND LOGOS ========== */}

        {/* Logo 1: PNG format */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('foxtalimg.png', { 
            width: 300, 
            quality: 90, 
            format: 'webp' 
          })}
          alt="Foxtal logo PNG"
          width={180}
          height={38}
        />

        {/* Logo 2: WebP format (already optimized) */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('foxtalimg.webp', { 
            width: 300, 
            quality: 85 
          })}
          alt="Foxtal logo WebP"
          width={180}
          height={38}
        />

        {/* Logo 3: JPEG format */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('foxtaleimg2.jpg', { 
            width: 300, 
            quality: 80, 
            format: 'avif' 
          })}
          alt="Foxtale logo JPEG"
          width={180}
          height={38}
        />

        {/* ========== PRODUCT IMAGES ========== */}

        {/* Product 1: Orange Bottle */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('orangebottle.png', { 
            width: 600, 
            quality: 85, 
            format: 'webp' 
          })}
          alt="Orange bottle product"
          width={400}
          height={400}
        />

        {/* Product 2: Purple Bottle */}
        <img
          className="dark:invert"
          src={getOptimizedImageUrl('purplebottle.png', { 
            width: 600, 
            quality: 85, 
            format: 'webp' 
          })}
          alt="Purple bottle product"
          width={400}
          height={400}
        />

        {/* ========== VIDEO SECTION ========== */}

        <video width="320" height="240" controls preload="none">
          <source src="/foxtalvideo.mp4" type="video/mp4" />
        </video>

        {/* ========== INSTRUCTIONAL TEXT ========== */}

        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>

        {/* ========== CALL TO ACTION BUTTONS ========== */}

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>

      {/* ========== FOOTER ========== */}

      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
