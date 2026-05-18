import { RussiaSalesChoropleth } from "@/components/dashboard/executive/russia-sales-choropleth";
import { PanelCard } from "@/components/dashboard/shared/panel-card";

export function RussiaMapPreviewBlock() {
  return (
    <PanelCard
      title="Russia · sales map"
      description="Federal-subject choropleth: retail, finance attach, dealer footprint, and O2O (preview mock)"
      className="border-border/50 bg-gradient-to-br from-card/90 via-card/80 to-[#0a0c10]/95"
      contentClassName="pt-4 pb-5"
    >
      <RussiaSalesChoropleth />
    </PanelCard>
  );
}
