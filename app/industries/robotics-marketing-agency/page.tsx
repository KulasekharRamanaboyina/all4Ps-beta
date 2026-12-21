"use client";
import React, { useEffect, useState } from "react";

import FAQSection from "@/app/components/FAQSection";
import CtaSection from "@/app/components/cta/CtaSection";
import { roboticsFaqs } from "@/lib/faqs";
import RoboticsLatestBlogs from "@/app/industries/robotics-marketing-agency/RoboticsLatestBlogs";
import { client } from "@/lib/sanity";
import { DetailedBlogPost } from "@/app/types";
/* =========================================================
   PAGE
========================================================= */

export default function RoboticsMarketingAgencyPage() {
  const [latestBlogs, setLatestBlogs] = useState<DetailedBlogPost[]>([]);

  useEffect(() => {
    async function fetchRoboticsBlogs() {
      try {
        const posts = await client.fetch(`
          *[_type == "post"] | order(publishedAt desc) {
            _id,
            title,
            "slug": slug.current,
            publishedAt,
            excerpt,
            mainImage,
            featured,
            "readTime": select(
              defined(readTime) => readTime,
              "6 min read"
            ),
            "author": author-> {
              name,
              role,
              image,
              bio,
              socials {
                linkedin,
                twitter,
                email
              }
            },
            "categories": categories[]-> {
              title,
              "slug": slug.current
            }
          }
        `);

        const roboticsPosts: DetailedBlogPost[] = posts
          .filter((p: any) => {
            const slug = (p.slug || "").toLowerCase();
            const title = (p.title || "").toLowerCase();

            const categoryText = (p.categories || [])
              .map((c: any) => `${c.title || ""} ${c.slug || ""}`)
              .join(" ")
              .toLowerCase();

            return (
              slug.includes("robotics") ||
              slug.includes("robot") ||
              slug.includes("automation") ||
              slug.includes("deep-tech") ||
              title.includes("robotics") ||
              title.includes("robot") ||
              title.includes("automation") ||
              categoryText.includes("robotics") ||
              categoryText.includes("robot") ||
              categoryText.includes("automation") ||
              categoryText.includes("deep-tech")
            );
          })
          .slice(0, 3)
          .map((p: any) => ({
            id: p._id || p.slug,
            slug: p.slug,
            title: p.title,
            subtitle: p.excerpt || "",
            excerpt: p.excerpt || "",
            category: p.categories?.[0]?.title || "Robotics & Automation",
            publishedAt: p.publishedAt
              ? new Date(p.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "",
            readTime: p.readTime || "6 min read",
            mainImage: p.mainImage,
            featured: p.featured || false,
            author: p.author
              ? {
                  name: p.author.name || "all4Ps Team",
                  role: p.author.role || "B2B growth experts",
                  avatar: p.author.image,
                  bio: Array.isArray(p.author.bio)
                    ? p.author.bio
                        .map((block: any) =>
                          block.children?.map((c: any) => c.text).join(""),
                        )
                        .join(" ")
                    : p.author.bio || "",
                  socials: p.author.socials || {},
                }
              : {
                  name: "all4Ps Team",
                  role: "B2B growth experts",
                  avatar: "/images/Team_Members/Pavani.webp",
                  bio: "",
                  socials: {},
                },
            takeaways: [],
            body: [],
          }));

        setLatestBlogs(roboticsPosts);
      } catch (error) {
        console.error("Failed to load robotics blogs:", error);
      }
    }

    fetchRoboticsBlogs();
  }, []);

  return (
    <main className="min-h-screen bg-[#050308] text-white">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative flex min-h-[620px] items-center justify-center overflow-hidden px-6 py-28">
        {/* Background Glow */}

        <div className="pointer-events-none absolute inset-0">
          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[450px]
              w-[650px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#800080]/10
              blur-[130px]
            "
          />
        </div>

        {/* Background Gradient */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-[radial-gradient(circle_at_50%_45%,rgba(128,0,128,0.12),transparent_58%)]
          "
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {/* Eyebrow */}

          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#800080] sm:text-sm">
            ROBOTICS. AUTOMATION. GROWTH.
          </p>

          {/* Main Heading */}

          {/* Main Heading */}

<h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
  Robotics Marketing Agency
  <br />
  <span className="bg-gradient-to-r from-[#800080] via-[#c026d3] to-[#f472b6] bg-clip-text text-transparent">
    for B2B Growth
  </span>
</h1>

{/* Description */}

          {/* Description */}

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base md:text-lg">
          all4Ps helps B2B robotics, industrial automation and robotics technology companies strengthen their market positioning, reach relevant decision-makers and generate qualified demand. Through robotics-focused marketing strategy, SEO, technical content, demand generation and account-based marketing, we connect complex technology with clear business value.
          </p>

          {/* CTA */}

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/contact"
              className="
                inline-flex
                items-center
                justify-center
                rounded-lg
                bg-[#800080]
                px-7
                py-3.5
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-[#800080]/90
              "
            >
              Book a Strategy Call →
            </a>

            <a
              href="/portfolio/unbox"
              className="
                inline-flex
                items-center
                justify-center
                rounded-lg
                border
                border-white/20
                px-7
                py-3.5
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:border-[#800080]
                hover:text-[#800080]
              "
            >
              Explore Our Work
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 2 — THE CHALLENGE
      ===================================================== */}

      <section className="relative px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#800080]">
                THE CHALLENGE
              </p>

              <h2 className="text-3xl font-bold leading-tight md:text-5xl">
                Robotics is complex.
                <br />
                <span className="text-[#800080]">
                  Your marketing shouldn’t be.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-gray-400 md:text-lg">
                Robotics marketing needs to translate complex technology into
                clear business value for technical and commercial buyers.
              </p>
            </div>

            <div className="space-y-5 text-base leading-7 text-gray-400 md:text-lg">
              <p>
                Robotics and automation companies often sell highly technical
                products into complex B2B buying environments.
              </p>

              <p>
                Multiple stakeholders, long sales cycles, technical
                decision-making and crowded markets make generic marketing
                approaches less effective.
              </p>

              <p>
                The opportunity is to translate technical value into clear
                positioning, relevant messaging and qualified demand.
              </p>
            </div>
          </div>
        </div>
      </section>

      

{/* =====================================================
    SECTION 3 — B2B ROBOTICS MARKETING
===================================================== */}

<section className="relative px-6 py-16 md:py-20 lg:px-12">
  <div className="mx-auto max-w-6xl">
    <div className="mx-auto max-w-4xl text-center">

      <h2 className="mb-8 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        B2B Robotics Marketing That Connects{" "}
        <span className="bg-gradient-to-r from-[#800080] to-fuchsia-400 bg-clip-text text-transparent">
          Technology with Business Value
        </span>
      </h2>

      <div className="space-y-5 text-base leading-relaxed text-gray-400 md:text-lg">
        <p>
          Marketing robotics solutions requires a clear understanding of
          technical capabilities, business applications and B2B buying
          behaviour.
        </p>

        <p>
          Our approach connects robotics product positioning, technical
          communication, industry-focused content and targeted campaigns
          to help companies reach engineering, operations and business
          decision-makers.
        </p>

        <p>
          From communicating product differentiation to building demand
          among relevant accounts, we help robotics companies create
          marketing that supports their business growth.
        </p>
      </div>

    </div>
  </div>
</section>

{/* =====================================================
    INDUSTRIAL AUTOMATION MARKETING SECTION
===================================================== */}

<section className="relative px-6 py-16 md:py-20 lg:px-12">
  <div className="mx-auto max-w-6xl">
    <div className="mx-auto max-w-4xl text-center">

      <h2 className="mb-8 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        Industrial Automation{" "}
        <span className="bg-gradient-to-r from-[#800080] to-fuchsia-400 bg-clip-text text-transparent">
          Marketing
        </span>
      </h2>

      <div className="space-y-5 text-base leading-relaxed text-gray-400 md:text-lg">
        <p>
          Industrial automation buyers need to understand how a solution
          fits into their operations and addresses specific production
          or process challenges.
        </p>

        <p>
          We help industrial automation companies communicate their
          capabilities through application-focused messaging, technical
          content, search visibility and targeted B2B campaigns.
        </p>

        <p>
          The focus is on connecting automation technology with
          operational requirements and business priorities.
        </p>
      </div>

    </div>
  </div>
</section>

{/* =====================================================
    ROBOTICS PRODUCT LAUNCH MARKETING SECTION
===================================================== */}

<section className="relative px-6 py-16 md:py-20 lg:px-12">
  <div className="mx-auto max-w-6xl">
    <div className="mx-auto max-w-4xl text-center">

      <h2 className="mb-8 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        Robotics Product Launch{" "}
        <span className="bg-gradient-to-r from-[#800080] to-fuchsia-400 bg-clip-text text-transparent">
          Marketing
        </span>
      </h2>

      <p className="mb-8 text-base leading-relaxed text-gray-400 md:text-lg">
        Launching a robotics product requires more than announcing its
        technical features. Buyers need to understand its applications,
        differentiation and relevance to their operations.
      </p>

      <div className="text-left rounded-2xl border border-brand-purple/20 bg-[#0a0a0f]/40 p-6 md:p-8">

        <h3 className="mb-6 text-lg md:text-xl font-semibold text-white">
          Our robotics product launch marketing approach includes:
        </h3>

        <ul className="space-y-4 text-sm md:text-base leading-relaxed text-gray-300">
          <li className="flex gap-3">
            <span className="text-brand-purple">✦</span>
            Product positioning and value proposition development.
          </li>

          <li className="flex gap-3">
            <span className="text-brand-purple">✦</span>
            Target market and buyer identification.
          </li>

          <li className="flex gap-3">
            <span className="text-brand-purple">✦</span>
            Product-focused website and content messaging.
          </li>

          <li className="flex gap-3">
            <span className="text-brand-purple">✦</span>
            Launch campaigns across relevant digital channels.
          </li>

          <li className="flex gap-3">
            <span className="text-brand-purple">✦</span>
            Demand generation and sales enablement content.
          </li>
        </ul>

      </div>
    </div>
  </div>
</section>


      {/* =====================================================
          SECTION 3 — WHERE WE HELP
      ===================================================== */}

      <section className="border-y border-white/5 bg-white/[0.015] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#800080]">
              WHERE WE HELP
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              Turn complex robotics products
              <br />
              into <span className="text-[#800080]">clear market value.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Complex Products",
                text: "Translate complex robotics capabilities, such as robotic sorting, machine tending and automated assembly, into clear business value that buyers can understand.",
              },

              {
                title: "Long Buying Cycles",
                text: "Build content and campaigns that keep your brand relevant throughout the buying journey.",
              },

              {
                title: "Multiple Stakeholders",
                text: "Build messaging for engineering, operations, procurement and business leaders involved in evaluating robotics and automation solutions.",
              },

              {
                title: "Limited Market Visibility",
                text: "Improve visibility for robotics and automation solutions through industry-specific SEO, technical content and campaigns targeting relevant B2B buyers.",
              },

              {
                title: "Unclear Positioning",
                text: "Clarify what makes your robotics solution different and why buyers should care.",
              },

              {
                title: "Pipeline Pressure",
                text: "Connect marketing activity with qualified demand, opportunities and measurable growth.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.025]
                  p-7
                  transition-all
                  duration-300
                  hover:border-[#800080]/40
                  hover:bg-[#800080]/5
                "
              >
                <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>

                <p className="text-sm leading-6 text-gray-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
    SECTION 4 — WHAT WE DO
===================================================== */}

      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#800080]">
              WHAT WE DO
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              Marketing built around
              <br />
              <span className="text-[#800080]">robotics growth.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              From positioning and GTM strategy to demand generation, ABM and
              measurement, we help robotics and automation companies build a
              stronger B2B growth engine.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
  {[
    {
      title: "Brand Positioning",
      description:
        "Clarify your robotics solution's differentiation and communicate its value to technical and commercial buyers.",
      href: "/services/positioning-messaging",
    },
    {
      title: "GTM Strategy",
      description:
        "Identify priority markets across warehouse automation, manufacturing and industrial robotics, along with target accounts and the buying teams involved in purchase decisions.",
      href: "/services/gtm-execution",
    },
    {
      title: "Demand Generation",
      description:
        "Build demand for robotics and industrial automation solutions through targeted campaigns, technical content, SEO and relevant digital channels. We help connect marketing activity with target accounts, qualified enquiries and sales opportunities throughout the B2B buying journey.",
      href: "/services/demand-generation",
    },
    {
      title: "Account-Based Marketing",
      description:
        "Build targeted campaigns for priority robotics and automation accounts, engaging engineering, operations and business stakeholders with relevant messaging.",
      href: "/services/abm",
    },
    {
      title: "Content Marketing",
      description:
        "Create technical explainers, product demonstrations, industry-specific use cases and case studies that help robotics buyers understand complex solutions.",
      href: "/services/content-marketing",
    },
    {
      title: "SEO & Search Visibility",
      description:
        "Improve search visibility for robotics and automation solutions through industry-specific landing pages, technical SEO and content targeting relevant buyer searches.",
      href: "/services/seo-visibility",
    },
    {
      title: "Website Optimisation",
      description:
        "Optimise robotics websites with clear solution messaging, application-specific pages and enquiry journeys that help technical and commercial buyers evaluate your offerings.",
      href: "/services/website-optimisation",
    },
    {
      title: "Marketing Automation",
      description:
        "Automate lead follow-ups, nurture sequences and campaign workflows to keep robotics and industrial automation prospects engaged throughout longer B2B sales cycles.",
      href: "/services/marketing-automation",
    },
  ].map((service) => (
              <a
                key={service.title}
                href={service.href}
                className="
            group
            rounded-xl
            border
            border-white/10
            bg-white/[0.02]
            p-6
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-[#800080]/50
            hover:bg-[#800080]/5
          "
              >
                <div
                  className="
              mb-5
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              bg-[#800080]/10
              text-[#800080]
            "
                >
                  →
                </div>

                 <h3 className="text-base font-semibold group-hover:text-[#800080]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {service.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
      {/* =====================================================
          SECTION 5 — ROBOTICS EXPERIENCE
      ===================================================== */}

      <section className="border-y border-white/5 bg-white/[0.015] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#800080]">
              ROBOTICS EXPERIENCE
            </p>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <h2 className="text-3xl font-bold leading-tight md:text-5xl">
                Experience that goes
                <br />
                beyond the
                <span className="text-[#800080]"> strategy deck.</span>
              </h2>

              <p className="max-w-xl text-gray-400">
                We help robotics, automation and technology-led businesses turn
                complex products into clear market positioning, qualified demand
                and stronger B2B growth.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              
{
  number: "01",
  name: "Unbox Robotics",
  category: "Robotics & Warehouse Automation",
  text: "B2B marketing and digital initiatives for warehouse automation robotics, focused on communicating robotic solutions to relevant business audiences.",
  image: "/images/portfolio/unbox.webp",
  link: "/portfolio/unbox",
},

{
  number: "02",
  name: "ANSCER Robotics",
  category: "Robotics & Automation",
  text: "Marketing support for robotics and automation solutions, with a focus on communicating technical capabilities and their relevance to industrial applications.",
  image: "/images/portfolio/anscer.webp",
  link: "/portfolio/anscer",
},

{
  number: "03",
  name: "ROBIS Motherson",
  category: "Industrial Robotics",
  text: "Marketing strategy and communication for industrial robotics and automation, focused on presenting technical offerings clearly to B2B audiences.",
  image: "/images/portfolio/motherson.webp",
  link: "/portfolio/motherson",
},

            ].map((client) => (
              <div
                key={client.name}
                className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#09060d]
            transition-all
            duration-300
            hover:border-[#800080]/40
          "
              >
                {/* Client Image */}
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="
                h-full
                w-full
                object-cover
                object-center
                transition-transform
                duration-700
                group-hover:scale-105
              "
                  />
                </div>

                {/* Card Content */}
                <div className="relative p-7">
                  <div
                    className="
                pointer-events-none
                absolute
                right-0
                top-0
                h-32
                w-32
                rounded-full
                bg-[#800080]/10
                blur-3xl
                transition-all
                duration-500
                group-hover:bg-[#800080]/20
              "
                  />

                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <p className="text-xs font-bold tracking-wider text-[#800080]">
                        {client.number}
                      </p>

                      <span className="text-xs text-gray-600">ROBOTICS</span>
                    </div>

                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[#800080]">
                      {client.category}
                    </p>

                    <h3 className="mb-4 text-2xl font-bold text-white">
                      {client.name}
                    </h3>

                    <p className="text-sm leading-6 text-gray-400">
                      {client.text}
                    </p>

                    <a
                      href={client.link}
                      className="
                  mt-6
                  inline-block
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:text-[#800080]
                "
                    >
                      View Work →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 6 — OUR APPROACH
      ===================================================== */}

      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#800080]">
              OUR APPROACH
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              From market understanding
              <br />
              to <span className="text-[#800080]">measurable growth.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Research",
                text: "Understand your market, customers, competitors and buying journey.",
              },

              {
                number: "02",
                title: "Position",
                text: "Clarify your value proposition, differentiation and market messaging.",
              },

              {
                number: "03",
                title: "Activate",
                text: "Build and execute campaigns across content, ABM, SEO, paid and digital channels.",
              },

              {
                number: "04",
                title: "Measure",
                text: "Track engagement, demand, pipeline and performance to continuously improve.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-7
                  transition-all
                  duration-300
                  hover:border-[#800080]/40
                  hover:bg-[#800080]/5
                "
              >
                <span className="text-sm font-bold text-[#800080]">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection faqs={roboticsFaqs} />

      {/* =====================================================
    SECTION 8 — LATEST INSIGHTS or blogs
===================================================== */}
      <RoboticsLatestBlogs posts={latestBlogs} />
      {/* =====================================================
    SECTION 9 — CTA
===================================================== */}

      <section className="relative px-6 pb-24 pt-10 lg:px-12">
        <div
          className="
            relative
            mx-auto
            max-w-6xl
            overflow-hidden
            rounded-3xl
            border
            border-[#800080]/20
            bg-[#800080]/5
            px-7
            py-16
            text-center
            md:px-12
          "
        >
          {/* CTA Glow */}

          <div
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              h-80
              w-80
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#800080]/15
              blur-[120px]
            "
          />

          <div className="relative">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#800080]">
              READY TO GROW?
            </p>

            <h2 className="mx-auto max-w-3xl text-3xl font-bold md:text-5xl">
              Build a stronger growth engine
              <br />
              for your robotics business.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Let’s explore your market, positioning and growth opportunities
              and identify where marketing can create the biggest impact.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="/contact"
                className="
                  rounded-lg
                  bg-[#800080]
                  px-7
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-[#800080]/20
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:bg-[#800080]/90
                "
              >
                Book a Strategy Call →
              </a>

              <a
                href="/portfolio"
                className="
                  rounded-lg
                  border
                  border-white/20
                  px-7
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:border-[#800080]
                  hover:text-[#800080]
                "
              >
                Explore Our Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STRUCTURED DATA — BREADCRUMB
      ===================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",

            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.all4ps.co/",
              },

              {
                "@type": "ListItem",
                position: 2,
                name: "Industries",
                item: "https://www.all4ps.co/industries",
              },

              {
                "@type": "ListItem",
                position: 3,
                name: "Robotics Marketing Agency",
                item: "https://www.all4ps.co/industries/robotics-marketing-agency",
              },
            ],
          }),
        }}
      />

      {/* =====================================================
          STRUCTURED DATA — SERVICE
      ===================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",

            name: "Robotics Marketing & Demand Generation",

            provider: {
              "@type": "Organization",
              name: "all4Ps",
              url: "https://www.all4ps.co/",
            },

            serviceType: "B2B Robotics Marketing and Demand Generation",

            areaServed: "Worldwide",

            description:
              "B2B growth, demand generation, ABM, content, SEO, GTM and marketing automation services for robotics and automation companies.",
          }),
        }}
      />

      {/* =====================================================
          STRUCTURED DATA — FAQ
      ===================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",

            mainEntity: roboticsFaqs.map((faq) => ({
              "@type": "Question",

              name: faq.q,

              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
    </main>
  );
}
