import { Globe, Mail, MapPin, Phone } from "lucide-react";

// Black and white only. This lives on the site but is not part of it, and it
// also renders /print/cv, the source for the downloadable PDF.
// It repeats every entry in ResumeContent.tsx, so edits go in both.
const CVContent = () => {
  return (
    <>
      {/* Masthead */}
      <div className="mb-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="text-4xl font-medium tracking-tight text-black mb-1 print:[word-spacing:0.05em]">
              Brandon Odom
            </h2>
            <h2 className="text-base sm:text-xl text-neutral-600">
              Backend &amp; Cloud Software Engineer
            </h2>
          </div>

          {/* Contact details */}
          <div className="shrink-0 space-y-1 text-sm text-neutral-800">
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 shrink-0 text-neutral-500" />
              <a
                href="mailto:brandon.david.odom@gmail.com"
                className="text-inherit no-underline"
              >
                brandon.david.odom@gmail.com
              </a>
            </div>
            <div className="flex items-center">
              <Globe className="w-4 h-4 mr-2 shrink-0 text-neutral-500" />
              <a
                href="https://brandonodom.com"
                className="text-inherit no-underline"
              >
                brandonodom.com
              </a>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 shrink-0 text-neutral-500" />
              (228) 493-6366
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 shrink-0 text-neutral-500" />
              Bay St. Louis, Mississippi
            </div>
          </div>
        </div>
      </div>

      {/* Experience Section */}
      <div className="mb-8">
        <h3 className="text-base font-bold uppercase tracking-[0.15em] print:tracking-wider mb-3 text-black border-b border-neutral-300 pb-2 break-after-avoid">
          Professional Experience
        </h3>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 mb-1 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">
                Full-Stack Software Engineer
              </h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                Nov 2024 - Present
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              Freelance
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Designed and built a full-stack website end to end for a B2B
              industrial metals company as the sole engineer, using Next.js,
              React, TypeScript, and Tailwind to replace a legacy platform
            </li>
            <li>
              Chose Sanity as the CMS so non-technical salespeople could run the
              catalog themselves, modeling 51 products whose specs combine into
              57,000+ configurations
            </li>
            <li>
              Automated a daily sync with Vercel cron jobs and secured API
              routes that generates every valid configuration from Sanity and
              updates the Algolia search indexes
            </li>
            <li>
              Cut the largest catalog payloads from ~32 MB to ~2.6 MB with a
              custom compact encoding
            </li>
            <li>
              Built the quote-request flow with Next.js server actions, saving
              each customer&apos;s products, specs, and quantities to Sanity for
              the sales team to price
            </li>
            <li>
              Used AI coding tools (Claude Code) every day, reviewing all
              generated code before it shipped
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 mb-1 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">Career Break</h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                Jul 2022 - Nov 2024
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              Family Caregiving
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Moved home to care for an aging family member; returned to
              software engineering in 2024
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 mb-1 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">
                Software Development Engineer
              </h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                Sep 2019 - Jul 2022
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              Amazon Web Services
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Became AWS CodeStar&apos;s primary engineer in just five months,
              maintaining the live service and serving as the org-wide point of
              contact for security and compliance questions
            </li>
            <li>
              Updated and maintained 40+ ready-to-run project templates that
              used CloudFormation to set up AWS Code Suite pipelines, IAM, S3,
              and EC2, Elastic Beanstalk, or Lambda hosting
            </li>
            <li>
              Partnered with the region-build team to expand CodeStar to an
              additional AWS region
            </li>
            <li>
              Contributed to the early design of CodeCatalyst, CodeStar&apos;s
              successor, pushing for community-maintained templates, writing
              routing code, and documenting the service
            </li>
            <li>
              Resolved critical security issues while on call, tracing failures
              with CloudWatch dashboards and log queries, and maintained
              runbooks, scripts, and wikis
            </li>
            <li>
              Stepped in while off call to help a senior engineer deploy
              CodeStar&apos;s Log4j security fix, then took over managing the
              remaining deployments
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">
                Graduate Research Assistant
              </h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                Jan 2016 - Dec 2017
              </span>
            </div>
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 mb-1 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">
                Student Worker
              </h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                May 2014 - Dec 2015
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              Center for Advanced Vehicular Systems
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Built ANVEL-ROS, a real-time bridge that passed video, sensor
              data, and control commands between the Robot Operating System
              (ROS) and the ANVEL vehicle simulator
            </li>
            <li>
              Validated ANVEL&apos;s simulation accuracy by running identical
              commands on a physical robot and its digital twin
            </li>
            <li>
              Designed user interfaces for human-factors studies on robot
              teleoperation, measuring how different designs affected operator
              performance
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">IT Intern</h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                May 2012 - Jul 2012; May 2013 - Jul 2013
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              St. Stanislaus College
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Set up a computer lab from scratch, cloning drives and
              standardizing configurations across every machine
            </li>
            <li>
              Upgraded hardware and software across lab, teacher, and faculty
              computers campus-wide
            </li>
            <li>
              Onboarded teachers onto the PowerGrade grading system, creating
              and configuring their accounts
            </li>
          </ul>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mb-8">
        <h3 className="text-base font-bold uppercase tracking-[0.15em] print:tracking-wider mb-3 text-black border-b border-neutral-300 pb-2 break-after-avoid">
          Skills
        </h3>

        <div className="space-y-2 text-sm text-neutral-800 leading-normal">
          <div className="sm:flex">
            <h4 className="w-28 shrink-0 font-semibold text-black">
              Development
            </h4>
            <p>
              TypeScript, JavaScript, Python, Java, SQL, Node.js, React,
              Next.js, API Development, Sanity, Algolia, E-commerce
            </p>
          </div>

          <div className="sm:flex">
            <h4 className="w-28 shrink-0 font-semibold text-black">Cloud</h4>
            <p>
              AWS (EC2, Lambda, Elastic Beanstalk, S3, SQS, IAM, CloudWatch,
              CloudFormation, CodePipeline, CodeBuild, CodeDeploy, CodeCommit),
              Vercel, DigitalOcean, Serverless, Infrastructure as Code
            </p>
          </div>

          <div className="sm:flex">
            <h4 className="w-28 shrink-0 font-semibold text-black">DevOps</h4>
            <p>
              CI/CD, GitHub Actions, Docker, Linux, Git, On-Call, Agile/Scrum
            </p>
          </div>

          <div className="sm:flex">
            <h4 className="w-28 shrink-0 font-semibold text-black">AI</h4>
            <p>
              Claude Code, Claude, LLMs, MCP, Agentic Coding, Prompt
              Engineering, Context Engineering, AI Code Review
            </p>
          </div>
        </div>
      </div>

      {/* Education Section */}
      <div className="mb-8">
        <h3 className="text-base font-bold uppercase tracking-[0.15em] print:tracking-wider mb-3 text-black border-b border-neutral-300 pb-2 break-after-avoid">
          Education
        </h3>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 mb-1 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">
                MS in Computer Science{" "}
                <span className="text-sm font-normal text-neutral-800 align-baseline">
                  · Artificial Intelligence
                </span>
              </h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                2015 - 2017
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              Mississippi State University
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Master&apos;s Project, &quot;Therabot UI&quot;: designed and built
              a user-friendly interface for Therabot, a robotic therapy dog for
              children
            </li>
            <li>
              Researched under Prof. Cindy Bethel, co-authoring two
              peer-reviewed publications
            </li>
            <li>
              Completed a directed study with Prof. Chris Archibald, migrating
              the database and modernizing his CueCard pool simulator to a
              current Python release
            </li>
          </ul>
        </div>

        <div className="mb-5">
          <div className="break-inside-avoid">
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 mb-1 break-after-avoid">
              <h4 className="text-lg font-semibold text-black">
                BS in Computer Science{" "}
                <span className="text-sm font-normal text-neutral-800 align-baseline">
                  · Minor in Cognitive Science
                </span>
              </h4>
              <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
                2011 - 2015
              </span>
            </div>
            <div className="text-sm font-medium text-black mb-2 break-after-avoid">
              Mississippi State University
            </div>
          </div>
          <ul className="text-sm text-neutral-800 space-y-1 pl-4 list-disc leading-normal">
            <li>
              Member of the Social, Therapeutic, and Robotic Systems (STaRS) Lab
            </li>
          </ul>
        </div>
      </div>

      {/* Publications Section */}
      <div className="mb-8">
        <h3 className="text-base font-bold uppercase tracking-[0.15em] print:tracking-wider mb-3 text-black border-b border-neutral-300 pb-2 break-after-avoid">
          Publications
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-baseline gap-x-4 break-after-avoid">
            <div>
              <h4 className="text-lg font-semibold text-black">
                &quot;Therabot™: A Robotic Support Companion&quot;
              </h4>
              <p className="text-sm text-neutral-800 leading-relaxed">
                Darrow, Sarah, Aaron Kimbrell, Nikhil Lokhande, Nicholas
                Dinep-Schneider, T. J. Ciufo,{" "}
                <span className="font-semibold">Brandon Odom</span>, Zachary
                Henkel, and Cindy L. Bethel. &quot;Therabot™: A Robotic Support
                Companion.&quot; In Companion of the 2018 ACM/IEEE International
                Conference on Human-Robot Interaction, pp. 37-37. ACM, 2018.
              </p>
            </div>
            <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
              2018
            </span>
          </div>

          <div className="flex justify-between items-baseline gap-x-4 break-after-avoid">
            <div>
              <h4 className="text-lg font-semibold text-black">
                &quot;ANVEL-ROS: The integration of the robot operating system
                with a high-fidelity simulator.&quot;
              </h4>
              <p className="text-sm text-neutral-800 leading-relaxed">
                Hudson, Christopher R., Alexander Lalejini,{" "}
                <span className="font-semibold">Brandon Odom</span>, Cindy L.
                Bethel, Daniel W. Carruth, Phillip J. Durst, and Christopher
                Goodin. &quot;ANVEL-ROS: The integration of the robot operating
                system with a high-fidelity simulator.&quot; In Proceedings of
                the Ground Vehicle Systems Engineering and Technology Symposium,
                p. 378. 2015.
              </p>
            </div>
            <span className="shrink-0 text-sm text-neutral-800 tabular-nums">
              2015
            </span>
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="mb-8 break-inside-avoid">
        <h3 className="text-base font-bold uppercase tracking-[0.15em] print:tracking-wider mb-3 text-black border-b border-neutral-300 pb-2 break-after-avoid">
          Certifications
        </h3>

        <div className="space-y-1 text-sm text-neutral-800">
          <div className="flex justify-between items-baseline gap-x-4">
            <span>Institutional Review Board (IRB) Certification</span>
            <span className="shrink-0 tabular-nums">2015</span>
          </div>
          <div className="flex justify-between items-baseline gap-x-4">
            <span>
              International Traffic in Arms Regulations (ITAR) Certification
            </span>
            <span className="shrink-0 tabular-nums">2014</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CVContent;
