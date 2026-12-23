import Image from "next/image";
import Container from "@/app/components/Container";
import Button from "@/app/components/Button";

const features = [
  "1 Acre Private Estate",
  "50+ Lifestyle Amenities",
  "Limited Luxury Residences",
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#090909] py-32 text-white"
    >
      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <p className="mb-4 text-sm uppercase tracking-[0.45em] text-[#C9A227]">

              Signature Project

            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-6xl">

              The Reserve

            </h2>

            <p className="mt-6 text-lg leading-8 text-white/70">

              A one-acre private estate crafted for those
              who appreciate timeless architecture,
              exceptional privacy and curated luxury.

            </p>

            <div className="mt-10 space-y-5">

              {features.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
                >

                  <div className="h-2 w-2 rounded-full bg-[#C9A227]" />

                  <span className="text-white/90">

                    {item}

                  </span>

                </div>

              ))}

            </div>

            <div className="mt-12">

              <Button>

                Explore Project

              </Button>

            </div>

          </div>

          {/* Right */}

          <div className="overflow-hidden rounded-[40px]">

            <Image
              src="/images/projects/front_face.jpg"
              alt="The Reserve"
              width={900}
              height={1100}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </div>

      </Container>
    </section>
  );
}