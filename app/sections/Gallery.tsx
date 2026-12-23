// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";

// const images = [
//   {
//     src: "/images/gallery/01.jpg",
//     title: "The Landmark",
//     span: "lg:col-span-2 lg:row-span-2",
//   },
//   {
//     src: "/images/gallery/02.jpg",
//     title: "Grand Arrival",
//   },
//   {
//     src: "/images/gallery/03.jpg",
//     title: "Private Club",
//   },
//   {
//     src: "/images/gallery/04.jpg",
//     title: "Refined Interiors",
//   },
//   {
//     src: "/images/gallery/05.jpg",
//     title: "Garden Sanctuary",
//   },
//   {
//     src: "/images/gallery/06.jpg",
//     title: "The Reserve After Dark",
//     span: "lg:col-span-2",
//   },
// ];

// export default function Gallery() {
//   return (
//     <section
//       id="gallery"
//       className="bg-[#0A0A0A] py-40"
//     >
//       <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-16">

//         {/* Heading */}

//         <div className="mx-auto mb-24 max-w-3xl text-center">

//           <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-[#B89B5E]">
//             A Glimpse of The Reserve
//           </p>

//           <h2
//             style={{ fontFamily: "var(--font-heading)" }}
//             className="text-5xl leading-tight text-white md:text-7xl"
//           >
//             Discover
//             <br />
//             Timeless Luxury
//           </h2>

//           <p className="mt-8 text-lg leading-9 text-white/70">
//             A curated collection showcasing architecture,
//             interiors and landscapes crafted for exceptional
//             living.
//           </p>

//         </div>

//         {/* Gallery */}

//         <div className="grid gap-6 lg:grid-cols-3">

//           {images.map((image, index) => (

//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 60 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}
//               className={`group relative overflow-hidden rounded-[32px] ${image.span ?? ""}`}
//             >

//               <Image
//                 src={image.src}
//                 alt={image.title}
//                 width={1200}
//                 height={900}
//                 className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
//               />

//               {/* Overlay */}

//               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

//               {/* Title */}

//               <div className="absolute bottom-8 left-8 translate-y-6 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">

//                 <h3
//                   style={{ fontFamily: "var(--font-heading)" }}
//                   className="text-3xl text-white"
//                 >
//                   {image.title}
//                 </h3>

//               </div>

//             </motion.div>

//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }