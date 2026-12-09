
import Image from "next/image";
import Link from "next/link";
import businessCardsImage from "@/assets/images/busniss card/business-card-hero.jpg";
import flyersImage from "@/assets/images/flayrs/DL-Flyer_printing.jpg";
import brochuresImage from "@/assets/images/flayrs/1-14.jpg";
import letterheadsImage from "@/assets/images/latterhead/5-18.jpg";
import voucherImage from "@/assets/images/voucher/onecolor-1-1.jpg";
import flagsImage from "@/assets/images/flag/3-9.jpg";
import sailFlagImage from "@/assets/images/sail flag/Sail-flag-black.jpeg";
import tearflag from "@/assets/images/eye drop/4-8.jpg";
import tableflag from "@/assets/images/table flag/12-9.jpg";
import custommugs from "@/assets/images/mug/Two-Tone-Mugs-with-Sublimation-Printing.webp"
import waterbottle from "@/assets/images/bottle/bottles1.jpg"
import pens from "@/assets/images/pen/10-6.jpg"
import payment from "@/assets/images/voucher/payment.jpg";
import gatepass from "@/assets/images/voucher/gatepass.jpg";
import delivery from "@/assets/images/voucher/delivery.jpg";
import keychain from "@/assets/images/keychan/9.webp";
import office from "@/assets/images/office name/2-10.jpg";
import desk from "@/assets/images/desk name/Resize-4-5.jpg";
import door from "@/assets/images/door name/6-10.jpg";
import wall from "@/assets/images/wall name/Wall-Name-Plate.webp";
import pvc from "@/assets/images/pvc sticker/4-11.jpg";
import vinyl from "@/assets/images/vinyl sticker/Printed.jpg";
import diecut from "@/assets/images/dei cut/8-13.jpg";
import custom from "@/assets/images/vinyl sticker/1-12.jpg";









const productSections = [
  {
    title: "Digital & Marketing",
    products: [
      {
        name: "Business Cards",
        description: "Premium business cards to make your first impression memorable.",
        image: businessCardsImage,
        href: "/business-card-printing-dubai",
      },
      {
        name: "Flyers",
        description: "Eye-catching flyers to promote your business and services.",
        image: flyersImage,
        href: "/flyer-printing-dubai",
      },
      {
        name: "Brochures",
        description: "Professional brochures to showcase your brand.",
        image: brochuresImage,
        href: "/brochure-printing-dubai",
      },
      {
        name: "Letterheads",
        description: "Custom printed letterheads for your business identity.",
        image: letterheadsImage,
        href: "/letterhead-printing-dubai",
      },
    ],
  },
  {
    title: "Offset",
    products: [
      {
        name: "Receive Voucher",
        description: "Professionally printed receive vouchers for business transactions.",
        image: voucherImage,
        href: "/receive-voucher-printing-dubai",
      },
      {
        name: "Payment Voucher",
        description: "Custom payment vouchers for organized business records.",
        image: payment,
        href: "/payment-voucher-printing-dubai",
      },
      {
        name: "Gate Pass Voucher",
        description: "Quality printed gate pass vouchers for your business.",
        image: gatepass,
        href: "/gate-pass-voucher-printing-dubai",
      },
      {
        name: "Delivery Voucher",
        description: "Professional delivery vouchers for smooth business operations.",
        image: delivery,
        href: "/delivery-voucher-printing-dubai",
      },
    ],
  },
  {
    title: "Indoor & Outdoor",
    products: [
      {
        name: "Door Name Plate",
        description: "Stylish custom name plates for doors and entrances.",
        image: door,
        href: "/door-name-plate-printing-dubai",
      },
      {
        name: "Desk Name Plate",
        description: "Professional desk name plates for offices and workspaces.",
        image: desk,
        href: "/desk-name-plate-printing-dubai",
      },
      {
        name: "Wall Name Plate",
        description: "Custom wall name plates to enhance your space.",
        image: wall,
        href: "/wall-name-plate-printing-dubai",
      },
      {
        name: "Office Name Plate",
        description: "Personalized name plates for your Office entrance.",
        image:  office,
        href: "/office-name-plate-printing-dubai",
      },
    ],
  },
  {
    title: "Flags",
    products: [
      {
        name: "Sail Flags",
        description: "Attractive sail flags for outdoor promotions and events.",
        image: sailFlagImage,
        href: "/sail-flag-printing-dubai",
      },
      {
        name: "Tear Drop Flags",
        description: "Eye-catching tear drop flags for your brand promotions.",
        image: tearflag,
        href: "/tear-drop-flag-printing-dubai",
      },
      {
        name: "L Shape Flags",
        description: "Custom L shape flags for events and business displays.",
        image: flagsImage,
        href: "/l-shape-flag-printing-dubai",
      },
      {
        name: "Table Flags",
        description: "Professional table flags for offices and conferences.",
        image: tableflag,
        href: "/table-flag-printing-dubai",
      },
    ],
  },
  {
    title: "Corporate Gift",
    products: [
      {
        name: "Custom Mugs",
        description: "Personalized mugs printed with your logo and design.",
        image: custommugs,
        href: "/custom-mug-printing-dubai",
      },
      {
        name: "Water Bottles",
        description: "Custom branded water bottles for everyday use.",
        image: waterbottle,
        href: "/water-bottle-printing-dubai",
      },
      {
        name: "Pens",
        description: "Professional promotional pens customized with your brand.",
        image: pens,
        href: "/pen-printing-dubai",
      },
      {
        name: "Keychains",
        description: "Customized keychains for memorable brand promotion.",
        image: keychain,
        href: "/keychain-printing-dubai",
      },
    ],
  },
  {
    title: "Sticker & Label",
    products: [
      {
        name: "PVC Stickers",
        description: "Durable PVC stickers for branding and promotional use.",
        image: pvc,
        href: "/pvc-sticker-printing-dubai",
      },
      {
        name: "Vinyl Stickers",
        description: "High-quality vinyl stickers for indoor and outdoor use.",
        image: vinyl,
        href: "/vinyl-sticker-printing-dubai",
      },
      {
        name: "Die Cut Stickers",
        description: "Custom-shaped die cut stickers made for your brand.",
        image: diecut,
        href: "/die-cut-sticker-printing-dubai",
      },
      {
        name: "Custom Stickers",
        description: "Personalized stickers designed around your requirements.",
        image: custom,
        href: "/custom-sticker-printing-dubai",
      },
    ],
  },
];

export default function Products() {
  return (
    <div>
      {productSections.map((section, index) => (
        <section
          key={section.title}
          className={`px-6 py-20 md:py-24 ${
            index % 2 === 0 ? "bg-[#F4F8FC]" : "bg-white"
          }`}
        >
          <div className="mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-14 text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#08B9ED]">
                Explore Our Collection
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#0875E8] md:text-4xl">
                {section.title}
              </h2>

              <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-[#08B9ED]" />
            </div>

            {/* Product Cards */}
            <div className="grid grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-4">
              {section.products.map((product) => (
                <Link
                  key={product.name}
                  href={product.href}
                  className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#0875E8] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0875E8]"
                >
                {/* Product Image */}
<div className="relative h-40 w-full overflow-hidden bg-slate-100 sm:h-56">
  {product.image ? (
    <Image
      src={product.image}
      alt={product.name}
      fill
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
      className="object-cover transition duration-500 group-hover:scale-110"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-slate-200">
      <span className="text-slate-500">Image Coming Soon</span>
    </div>
  )}
</div>
                  {/* Product Details */}
                  <div className="p-3 text-center sm:p-6">
                    <h3 className="text-sm font-extrabold text-[#071B3A] transition group-hover:text-[#0875E8] sm:text-lg">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-600 sm:mt-3 sm:text-sm sm:leading-6">
                      {product.description}
                    </p>

                    <span className="mt-4 inline-block text-xs font-bold text-[#0875E8] transition group-hover:text-[#08B9ED] sm:text-sm">
                      Explore More →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
      ))}
    </div>
  );
}
