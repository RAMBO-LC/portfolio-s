import { FiArrowUpRight, FiCpu, FiLayers, FiMic, FiScissors } from "react-icons/fi";
import "./Work.css";

const projects = [
  {
    name: "Lane Lab",
    icon: FiCpu,
    stack: "JavaScript / Canvas",
    description: "Watch a radial-basis network pick open lanes across eight traffic formations, then take the wheel and try the same course yourself.",
    link: "https://rambo-lc.github.io/neuralnetwork/",
    action: "Drive the course",
  },
  {
    name: "VaaniPay",
    icon: FiMic,
    stack: "React / TypeScript",
    description: "Practise a payment by voice in English, Hindi, Gujarati, or Hinglish. Review the recipient and amount before confirming with simulated money.",
    link: "https://vaanipay.rambo-5697.chatgpt.site/",
    action: "Try the simulator",
    video: "https://youtu.be/B0tlQpb2y0Q",
  },
  {
    name: "Shared Brain",
    icon: FiLayers,
    stack: "Electron / TypeScript",
    description: "Give a coding agent the decisions behind its next task. Shared Brain searches a local Markdown vault and assembles a cited context packet within a byte budget.",
    link: "https://github.com/RAMBO-LC/RAMBO-LC/tree/main/projects/shared-brain",
    action: "Read walkthrough",
  },
  {
    name: "PreySense",
    icon: FiCpu,
    stack: "C# / .NET",
    description: "An adaptation of G-Helper for Acer Predator laptops. Tune fan curves and watch temperatures, fan speeds and power draw in a compact overlay.",
    link: "https://github.com/RAMBO-LC/PreySense",
    action: "View repository",
  },
  {
    name: "Prompt Trim",
    icon: FiScissors,
    stack: "Python / FastAPI",
    description: "Compress a prompt locally with LLMLingua-2, preserve code and structured input, and compare token counts before copying the result.",
    link: "https://github.com/RAMBO-LC/RAMBO-LC/tree/main/projects/prompt-trim",
    action: "Read walkthrough",
  },
];

export default function Work() {
  return (
    <section id="work" className="portfolio-work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <div className="work-list">
        {projects.map(({ name, icon: Icon, stack, description, link, action, video }) => (
          <article className="work-project" key={name}>
            <div className="work-meta"><Icon aria-hidden="true" /><span>{stack}</span></div>
            <h3>{name}</h3>
            <p>{description}</p>
            <div className="work-action">
              <a className="work-primary" href={link} aria-label={name + " — " + action}>{action} <FiArrowUpRight aria-hidden="true" /></a>
              {video && <a className="work-video" href={video} aria-label={"Watch " + name + " demo on YouTube"}>Watch demo on YouTube <FiArrowUpRight aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
