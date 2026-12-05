import ResponsiveCanvasPage from "./components/ResponsiveCanvasPage";
import UxCaseStudyDetail from "./components/UxCaseStudyDetail";

const prototypeUrl = "https://verbalytics.netlify.app";

export default function VerbalyticsPage() {
  return (
    <ResponsiveCanvasPage>
      <UxCaseStudyDetail
        heroImage="/images/SMS_main.png"
        heroAlt="Verbalytics mascot, a green train with a smiling face"
        heroFit="contain"
        title="Verbalytics — SMS Learning Prototype"
        metadata={[
          { label: "Project Type", value: "UX Research & Product Design" },
          { label: "Timeline", value: "Fall 2026" },
          { label: "Team", value: "JAS" },
          { label: "Course", value: "ATCM 4341" },
          { label: "Role", value: "UX Research & Design Team Member" },
          { label: "Tools", value: "FigJam, Figma" },
        ]}
        projectUrl={prototypeUrl}
        projectLabel="View Interactive Prototype"
        sections={[
          {
            title: "Project Overview",
            content: [
              "Verbalytics is a dental training platform designed to help treatment coordinators improve their knowledge and patient communication skills.",
              "For this project, our team explored how to make dental training more accessible, engaging, and manageable for coordinators with busy schedules.",
              "We developed an SMS-based learning concept that allows users to access short lessons, knowledge checks, and AI-powered patient conversation practice through a familiar messaging experience.",
              "Our goal was to make learning easier to access without adding unnecessary steps to a coordinator's daily routine.",
            ],
          },
          {
            title: "The Challenge",
            subtitle: "Learning Shouldn't Feel Like Another Task",
            content: [
              "Dental treatment coordinators are responsible for helping patients understand treatment options, insurance, and financial information.",
              "However, their daily responsibilities can make it difficult to find time for continuous training.",
              "Through our research, we identified three main challenges:",
              { label: "Limited Time", text: "Busy schedules make long training modules difficult to complete." },
              { label: "Knowledge Gaps", text: "New coordinators may struggle with dental terminology, insurance, and patient questions." },
              { label: "Limited Practice", text: "Coordinators don't always have enough opportunities to practice patient conversations." },
              "These challenges highlighted the need for a training experience that could fit naturally into their workday.",
            ],
          },
          {
            title: "User Research",
            subtitle: "Understanding Our Users",
            content: [
              "Our team conducted interviews with dental treatment coordinators, trainers, and dental professionals to better understand their experiences with training.",
              "We learned that coordinators have different learning needs depending on their experience levels.",
              "New coordinators often need quick access to information, while experienced coordinators benefit from opportunities to practice and strengthen their communication skills.",
              "We also found that training often happens during available downtime rather than during dedicated learning sessions.",
              { label: "Key Insight", text: "Training should adapt to the user's schedule rather than requiring users to make additional time for it." },
            ],
          },
          {
            title: "Problem Statement",
            content: [
              "Dental treatment coordinators need a convenient way to learn and practice because traditional training can be difficult to fit into their busy workdays.",
            ],
          },
          {
            title: "How Might We...",
            content: [
              "Make dental training quicker, easier to access, and more convenient for coordinators during their daily routines?",
            ],
          },
          {
            title: "Ideation",
            subtitle: "Exploring Different Approaches",
            content: [
              "Our team explored multiple concepts to make dental training more engaging and accessible.",
              "One of our initial ideas was inspired by Duolingo and Tamagotchi, incorporating virtual pets, rewards, and progress tracking to encourage consistent learning.",
              "We also explored AI-powered patient conversation practice, allowing coordinators to build confidence in a low-pressure environment.",
              "As we evaluated our ideas, we began considering whether a simpler experience might better support coordinators who have limited time during their workday.",
              "This led us toward an SMS-based training concept.",
            ],
            images: [
              { src: "/images/SMS_Wireframes.png", alt: "Notebook sketches of the learning home screen, practice list, and treatment-plan scenario" },
            ],
            columns: 1,
          },
          {
            title: "Design Iteration",
            subtitle: "From Gamification to Simplicity",
            content: [
              "Our original concept focused on gamification and interactive learning features.",
              "However, our research emphasized the importance of accessibility, convenience, and efficiency.",
              "We explored a low-frills alternative that reduced unnecessary navigation and focused on providing quick access to training.",
              "Instead of requiring users to open an app, log in, and search through modules, the SMS concept would bring learning directly into a familiar messaging interface.",
              { label: "Our Design Direction", text: "Less navigation. More learning." },
            ],
            images: [
              { src: "/images/SMS_midfi1.png", alt: "Dental implant module with progress and a start or resume option", className: "h-[610px] object-contain" },
              { src: "/images/SMS_midfi2.png", alt: "Community screen with streaks, a feed, and a leaderboard link", className: "h-[610px] object-contain" },
              { src: "/images/SMS_midfi3.png", alt: "Early SMS flow with answer replies and illustrated feedback", className: "h-[610px] object-contain" },
            ],
            columns: 3,
          },
          {
            title: "The Solution",
            subtitle: "Introducing SMS-Based Verbalytics",
            content: [
              "Our proposed solution focuses on three main features.",
              { label: "01 — SMS-Based Learning", text: "Bite-sized lessons that help coordinators learn during short breaks or available downtime." },
              { label: "02 — Interactive Knowledge Checks", text: "Quick questions designed to reinforce dental terminology, insurance knowledge, and treatment-related information." },
              { label: "03 — AI Patient Practice", text: "Simulated patient conversations that allow coordinators to practice communication skills and receive immediate feedback." },
              "We also explored friendly conversational language, GIFs, and stickers to make learning feel more approachable and engaging.",
            ],
          },
          {
            title: "Prototyping",
            subtitle: "Bringing the Concept to Life",
            content: [
              "Our team developed an interactive prototype to demonstrate how dental training could work through an SMS-style experience.",
              "The prototype allows users to interact with short training activities, answer knowledge-based questions, and explore AI-supported patient conversations.",
              "We focused on creating a simple and familiar interface that minimizes unnecessary navigation.",
            ],
            link: { url: prototypeUrl, label: "View Interactive Prototype" },
            images: [
              { src: "/images/SMS_Prototype.png", alt: "Verbalytics daily question about dental implants with four answer options", className: "mx-auto max-h-[690px] object-contain" },
            ],
            columns: 1,
            video: { src: "/images/SMS_Demo.mp4", label: "Verbalytics SMS prototype demo" },
          },
          {
            title: "Design Decisions",
            subtitle: "Why SMS?",
            content: [
              "We chose to explore SMS because it provides a familiar and accessible communication format.",
              "Our design focused on three priorities:",
              { label: "Accessibility", text: "Reduce the need for additional downloads, logins, and complicated navigation." },
              { label: "Convenience", text: "Allow coordinators to access training during short periods of downtime." },
              { label: "Simplicity", text: "Keep the experience focused on learning rather than adding unnecessary features." },
              "By reducing the steps needed to access training, we aimed to create an experience that fits more naturally into a coordinator's daily workflow.",
            ],
          },
          {
            title: "Limitations & Future Opportunities",
            content: [
              "While the SMS-based concept offers a simpler approach to training, we also identified limitations that would need to be addressed in future development.",
              "These include managing conversation history, supporting GIFs and images across messaging platforms, and adapting training content to shorter message formats.",
              "Future opportunities include implementing actual SMS delivery through Twilio, using phone numbers for account management, and developing a customized AI model specifically for dental training.",
              "The current prototype demonstrates the proposed experience rather than a fully implemented SMS service.",
            ],
          },
          {
            title: "Reflection",
            subtitle: "What I Learned",
            content: [
              "This project helped me understand the importance of designing around real user needs instead of focusing only on adding more features.",
              "Through user research, brainstorming, and design iteration, I learned how important it is to consider the user's environment, daily responsibilities, and available time.",
              "One of my biggest takeaways was that creating a better user experience does not always mean making something more complex.",
              "Sometimes, removing unnecessary steps can make a product more useful and accessible.",
              "This project strengthened my understanding of user-centered design and how research insights can guide meaningful design decisions.",
              "Less Navigation. More Learning.",
            ],
          },
        ]}
      />
    </ResponsiveCanvasPage>
  );
}
