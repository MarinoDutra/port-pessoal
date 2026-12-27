import { skillCategories } from "@/data/skills";
import SkillIcon from "@/components/SkillIcon";
import SectionHeading from "@/components/SectionHeading";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Skills" description="Tecnologias e ferramentas que uso, com o nível em que me vejo hoje." />

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group) => (
            <div key={group.category}>
              <h3 className="font-display text-xl font-semibold">{group.category}</h3>
              <ul className="mt-4 border-t border-slate-300 dark:border-slate-800">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3 border-b border-slate-200 py-3.5 dark:border-slate-800">
                    <SkillIcon name={skill.name} className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-300" />
                    <span className="font-medium">{skill.name}</span>
                    <span className="ml-auto text-[15px] text-slate-600 dark:text-slate-400">{skill.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
