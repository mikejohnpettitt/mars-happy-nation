import ProjectPage from "@/app/ui/project-page";
export default function Page() {
    const title = "Shwiger"
    const subtitle = "Chinese flashcard app"
    const description = "Description of the project... Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi. Description of the project... Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi."
    const heroImage = {url: "/images/Placeholder_Hero.png", description: "Hero Placeholder"}
    const url = "https://www.shwiger.app"
      const projectImages = [
    {url: "/images/Placeholder_1.png", description: "First Placeholder"},
    {url: "/images/Placeholder_2.png", description: "Second Placeholder"},
    {url: "/images/Placeholder_3.png", description: "Third Placeholder"},
    {url: "/images/Placeholder_1.png", description: "Fourth Placeholder"},
    {url: "/images/Placeholder_2.png", description: "Fifth Placeholder"},
    {url: "/images/Placeholder_3.png", description: "Sixth Placeholder"}
  ]
    return (
        <ProjectPage 
        title={title}
        subtitle={subtitle}
        description={description}
        heroImage={heroImage}
        images={projectImages}
        url={url}
        ></ProjectPage>
    )
}