import type { Metadata } from "next";
import Link from "next/link";
import { projectsData } from "@/lib/projects";
import ProjectPageClient from "./ProjectPageClient";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);
  if (!project) return {};
  const title = `${project.title} — Khaled Yousef`;
  return {
    title,
    description: project.tagline,
    openGraph: { type: "website", siteName: "Khaled Yousef Portfolio", title, description: project.tagline },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/#work" className="text-pastel-purple hover:underline">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return <ProjectPageClient project={project} />;
}
