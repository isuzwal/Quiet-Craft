'use client';
import { Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  image: string;
}

const products = [
  {
    name: 'Wireless Earbuds Pro',
    description: 'Noise-cancelling, 30hr battery',
    price: 89.99,
    image: '/images/Earbud.png',
  },
  {
    name: 'Mechanical Keyboard',
    description: 'Hot-swappable switches, RGB backlit',
    price: 129.99,
    image: 'https://picsum.photos/seed/keyboard/200',
  },
  {
    name: 'Smart Watch X2',
    description: 'Heart rate + sleep tracking, 7-day battery',
    price: 199.5,
    image: 'https://picsum.photos/seed/smartwatch/200',
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof IPX7, 12hr playtime',
    price: 59.99,
    image: 'https://picsum.photos/seed/speaker/200',
  },
  {
    name: '4K Webcam',
    description: 'Auto-focus, built-in ring light',
    price: 74.0,
    image: 'https://picsum.photos/seed/webcam/200',
  },
  {
    name: 'USB-C Hub 8-in-1',
    description: 'HDMI, SD card, 100W passthrough',
    price: 39.99,
    image: 'https://picsum.photos/seed/usbhub/200',
  },
];
export const ProductCards = () => {
  return (
    <div className="  w-full   h-screen border flex justify-center  items-center">
      <div className="relative w-full max-w-sm mx-auto">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-gray-100  dark:from-neutral-950/80 to-transparent z-10" />
        <div className="flex flex-col gap-3 h-[420px] overflow-y-auto py-6 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.map((p, i) => (
            <Eardbus key={i} {...p} />
          ))}
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-100 dark:from-neutral-950/80 to-transparent z-10" />
      </div>
    </div>
  );
};

const Eardbus = ({ name, description, price, image }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);

  const updateQuantity = (par: number) => {
    const val = Math.max(1, quantity + par);
    setQuantity(val);
  };
  return (
    <div className="   mx-auto max-w-xs   w-full   ">
      <div className="main-div px-2 py-3   rounded-xl   w-full border flex  justify-between gap-3  items-center bg-white border-neutral-300 dark:bg-neutral-900 dark:border-neutral-800 ">
        {/*Image*/}
        <div className="shrink-0  rounded-xl    w-16 h-16 relative overflow-hidden  ">
          <Image
            src={image || '/images/isuzwal.jpeg'}
            alt="Product-Image"
            loading="lazy"
            fill
            sizes="64px"
            className="rounded-xl object-cover"
          />
        </div>
        {/*Product info*/}
        <div className="  flex-1  flex flex-col gap-2 min-w-0">
          <div className="flex flex-col gap-0.5  ">
            <span className="font-sans  text-[14px] font-semibold  text-neutral-900 dark:text-white">
              {name}
            </span>
            <p className="text-[10px] font-medium  text-neutral-600 dark:text-neutral-300 text-start leading-tight">
              {description}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-neutral-800 dark:text-white font-sans ">
              ${(price * quantity).toFixed(2)}
            </span>

            {/* Quantity stepper */}
            <div className="button-section   bg-black  border-neutral-900 flex w-fit px-2   gap-2 items-center justify-center border rounded-md">
              <button
                onClick={() => updateQuantity(-1)}
                disabled={quantity <= 1}
                className="cursor-pointer text-neutral-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className=" size-3" strokeWidth={2.5} />
              </button>
              <span className="text-xs font-mono text-white w-4 text-center tabular-nums">
                {quantity}
              </span>
              <button
                onClick={() => updateQuantity(1)}
                className="cursor-pointer text-neutral-300 hover:text-white transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className=" font-semibold size-3" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
