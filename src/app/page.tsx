"use client";
import { AppSidebar } from "@/components/home/appSidebar.tsx";
import store from "@/redux/store";
import { Provider } from "react-redux";
import Timeline from "@/components/home/timeline";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Home() {
  return (
    <Provider store={store}>
      <SidebarProvider open>
        <div className='h-dvh flex flex-col w-full max-w-full'>
          <div className='flex flex-row w-full grow'>
            <AppSidebar />
            <div className='flex-5/6'>skdkskdk kkkdkdkfddddddddddd</div>
          </div>
          <Timeline />
        </div>
      </SidebarProvider>
    </Provider>
  );
}
