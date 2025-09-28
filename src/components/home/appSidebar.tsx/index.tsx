import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { mediaListAddMedia } from "@/redux/media-list-slice";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { Plus } from "lucide-react";
import { useEffect } from "react";

export function AppSidebar() {
  const dispatch = useAppDispatch();
  const mediaList = useAppSelector((state) => state.mediaList.mediaList);
  useEffect(() => {
    dispatch(
      mediaListAddMedia([
        {
          extension: "mp4",
          fileName: "royashahr",
          localFileAddress: "/royashahr.mp4",
          size: 6823118,
          timestamp: new Date().getTime(),
          type: "video",
        },
        {
          extension: "mp4",
          fileName: "benyamin",
          localFileAddress: "/benyamin.mp4",
          size: 5237960,
          timestamp: new Date().getTime(),
          type: "video",
        },
      ])
    );
  }, []);
  return (
    <Sidebar collapsible='none' className='flex-1/6'>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Media</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus /> <span className='sr-only'>Add Project</span>
          </SidebarGroupAction>
          <SidebarGroupContent className='flex flex-row gap-4 p-2.5'>
            {mediaList.map((media) => {
              return (
                <div
                  key={media.id}
                  className='aspect-square flex-6/12  hover:scale-115 transition-all duration-200 shadow-md  rounded-md overflow-hidden'
                >
                  {media.type === "video" && (
                    <video
                      className='w-full h-full object-cover'
                      src={media.localFileAddress}
                    />
                  )}
                </div>
              );
            })}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
