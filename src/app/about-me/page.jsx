import TextBox from "@/app/ui/text-box";
import Navbar from "@/app/ui/navbar";
import Logo from "@/app/ui/logo";
import Carousel from "@/app/ui/carousel";
import SkillTag from "@/app/ui/skill-tag";
import styles from "@/app/ui/text-layout.module.scss";
import skillTagStyles from "@/app/ui/skill-tag.module.scss";
import Image from "next/image";

export default function Home() {

  const projectImages = [
    {url: "/images/Placeholder_1.png", description: "First Placeholder"},
    {url: "/images/Placeholder_2.png", description: "Second Placeholder"},
    {url: "/images/Placeholder_3.png", description: "Third Placeholder"},
    {url: "/images/Placeholder_1.png", description: "Fourth Placeholder"},
    {url: "/images/Placeholder_2.png", description: "Fifth Placeholder"},
    {url: "/images/Placeholder_3.png", description: "Sixth Placeholder"}
  ]

  return (
    <div className="container">
      <Navbar />
      <TextBox>
        <div className={`${styles.columns}`}>
          <div>
            <h3 className="d-flex">
              <Logo size="tiny" type="planet-only" />
              Mike Pettitt
            </h3>
            <div>
              <p>
                I am a freelance web developer and designer working primarily in the world of education and technology. After 13 years working in learning and development in a number of very varied roles, I decided to train up properly in web development and have a go at working with multiple clients, while also working on my own projects.
              </p>
              <p>
                I am British originally but have been living in France for 8 years, and I have clients all over the world.
              </p>
            </div>
          </div>
          <div className={styles.profilePictureContainer}>
            <Image className={styles.profilePicture} src="/images/mike.jpg" alt="picture of Mike" width="2051" height="2730"/>
            <div className={styles.logoOverlay}>
              <Logo size="small" type="planet-m"></Logo>
            </div>
          </div>
        </div>

        <div>
          <div className={skillTagStyles.skillTagContainer}>
            <SkillTag category={"green"} label={"React"}></SkillTag>
            <SkillTag category={"green"} label={"Next.js"}></SkillTag>
            <SkillTag category={"green"} label={"Prisma"}></SkillTag>
            <SkillTag category={"green"} label={"CSS"}></SkillTag>
            <SkillTag category={"green"} label={"Typescript"}></SkillTag>
          </div>
          <div className={skillTagStyles.skillTagContainer}>
            <SkillTag category={"orange"} label={"Learning design"}></SkillTag>
            <SkillTag category={"orange"} label={"Video production"}></SkillTag>
            <SkillTag category={"orange"} label={"Branding"}></SkillTag>
            <SkillTag category={"orange"} label={"Graphic design"}></SkillTag>
          </div>
          <div className={skillTagStyles.skillTagContainer}>
            <SkillTag category={"darkBlue"} label={"Adobe Illustrator"}></SkillTag>
            <SkillTag category={"darkBlue"} label={"Adobe Photoshop"}></SkillTag>
            <SkillTag category={"darkBlue"} label={"Adobe After Effects"}></SkillTag>
            <SkillTag category={"darkBlue"} label={"Adobe Premiere Pro"}></SkillTag>
            <SkillTag category={"darkBlue"} label={"Adobe Captivate"}></SkillTag>
            <SkillTag category={"darkBlue"} label={"Articulate Rise/Storyline"}></SkillTag>
            <SkillTag category={"darkBlue"} label={"Blender"}></SkillTag>
          </div>
          <div className={skillTagStyles.skillTagContainer}>
            <SkillTag category={"blue"} label={"English - native"}></SkillTag>
            <SkillTag category={"blue"} label={"French - Fluent (DALF C1)"}></SkillTag>
            <SkillTag category={"blue"} label={"Spanish - Intermediate (DELE B1)"}></SkillTag>
            <SkillTag category={"blue"} label={"Mandarin Chinese - Beginner (HSK3)"}></SkillTag>
          </div>
        </div>

      </TextBox>
    </div>
  );
}
