import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/tabs";
import { RowList } from "@/components/content/row-list";
import { Body, Label } from "@/components/content/typography";
import { Research } from "@/components/sections/athlete/research";
import { athlete } from "@/data/athlete";

export const Training = () => {
    const { strength, training } = athlete;

    return (
        <Tabs defaultValue="training" className="gap-6">
            <TabsList className="w-full sm:w-fit">
                <TabsTrigger value="training">{training.title}</TabsTrigger>
                <TabsTrigger value="strength">Strength</TabsTrigger>
                <TabsTrigger value="research">Research</TabsTrigger>
            </TabsList>
            <TabsContent value="training" keepMounted className="space-y-6">
                <Body>{training.intro}</Body>
                <RowList
                    rows={training.parts.map(({ title, text }) => ({ title, detail: text }))}
                />
            </TabsContent>
            <TabsContent value="strength" keepMounted className="space-y-6">
                <Body>{strength.intro}</Body>
                <div className="space-y-2">
                    <Label>Current block</Label>
                    <Body>{strength.currentBlock}</Body>
                </div>
                <div className="space-y-4">
                    <Label>Best working sets, not 1-rep maxes</Label>
                    <RowList
                        rows={strength.lifts.map(({ lift, best }) => ({
                            title: lift,
                            value: best,
                        }))}
                    />
                </div>
                <div className="space-y-2">
                    <Label>Body</Label>
                    <Body>{strength.body}</Body>
                </div>
            </TabsContent>
            <TabsContent value="research" keepMounted>
                <Research />
            </TabsContent>
        </Tabs>
    );
};
