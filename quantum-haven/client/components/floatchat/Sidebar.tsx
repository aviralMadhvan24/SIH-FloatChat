import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

export default function Sidebar() {
  return (
    <aside className="w-full lg:w-80 xl:w-96 shrink-0">
      <div className="space-y-4">
        <Card className="p-4">
          <h3 className="text-sm font-semibold mb-2">User Stats</h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-xl font-bold">128</div>
              <div className="text-xs text-foreground/60">Queries</div>
            </div>
            <div>
              <div className="text-xl font-bold">24</div>
              <div className="text-xs text-foreground/60">Saved</div>
            </div>
            <div>
              <div className="text-xl font-bold">6</div>
              <div className="text-xs text-foreground/60">Shares</div>
            </div>
          </div>
          <Separator className="my-3" />
          <div className="text-xs mb-1">Research Integrity Score</div>
          <Progress value={86} />
        </Card>

        <Card className="p-4">
          <h3 className="text-sm font-semibold mb-2">Professional Badges</h3>
          <div className="flex flex-wrap gap-2">
            <Badge variant="default">MoES Verified Researcher</Badge>
            <Badge variant="secondary">Data Validator</Badge>
            <Badge variant="outline">Contributor</Badge>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="text-sm font-semibold mb-2">Saved Visualizations</h3>
          <div className="space-y-2 text-sm text-foreground/70">
            <div className="p-2 rounded-md border hover:bg-secondary cursor-pointer">ARGO: Temp trend (Arabian Sea)</div>
            <div className="p-2 rounded-md border hover:bg-secondary cursor-pointer">Salinity heatmap (Bay of Bengal)</div>
            <div className="p-2 rounded-md border hover:bg-secondary cursor-pointer">Current speeds vs depth</div>
          </div>
        </Card>
      </div>
    </aside>
  );
}
