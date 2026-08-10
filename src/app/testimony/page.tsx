"use client";

import { useState, useEffect } from "react";
import { getTestimony, Testimony } from "@/app/data/mockData";
import SkeletonCard from "../components/SkeletonCard";

export default function TestimonyPage() {
  const [testimonyList, setTestimonyList] = useState<Testimony[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimony() {
      try {
        setLoading(true);
        const data = await getTestimony();
        setTestimonyList(data);
      } catch (error) {
        console.error("Failed to fetch testimony:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimony();
  }, []);

  return (
    <section>
      <div>
        <h1>Testimony</h1>

        <p>
          Apa pendapat teman-teman dan guru saya tentang kemampuan saya dalam bidang pemrograman dan pengembangan web? Berikut adalah beberapa testimoni yang mereka berikan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <SkeletonCard key={i} variant="testimonial" />
              ))
            : testimonyList.map((test) => (
                <div
                  key={test.id}
                  className="p-6 sm:p-8 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-indigo-500/30 transition-all duration-300"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: test.stars }).map((_, i) => (
                      <span
                        key={i}
                        className="text-amber-400 text-lg"
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <blockquote className="text-gray-300 italic leading-relaxed text-sm sm:text-base mb-8">
                    &ldquo;{test.quote}&rdquo;
                  </blockquote>

                  {/* Reviewer Meta */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-800/50">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-2xl shrink-0 border border-gray-800">
                      {test.avatar}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white leading-none">
                        {test.name}
                      </h4>

                      <p className="text-xs text-indigo-400 mt-1.5 leading-none">
                        {test.role}
                      </p>

                      <p className="text-xs text-gray-500 mt-1 leading-none">
                        {test.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}