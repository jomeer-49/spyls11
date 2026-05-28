import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Portfolio3D } from "@/components/site/Portfolio3D";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "أعمالنا — spyls" },
      { name: "description", content: "معرض أعمال spyls بتجربة ثلاثية الأبعاد." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <Portfolio3D />
    </SiteLayout>
  ),
});
