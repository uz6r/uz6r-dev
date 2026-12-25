import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/tabs";
import { T } from "@/components/language/translate";
import { RowList } from "@/components/content/row-list";
import { Body, Label } from "@/components/content/typography";
import { Research } from "@/components/sections/athlete/research";
import { athlete } from "@/data/athlete";

export const Training = () => {
    const { strength, training } = athlete;

    return (
        <Tabs defaultValue="training" className="gap-6">
            <TabsList className="w-full sm:w-fit">
                <TabsTrigger value="training">
                    <T>{training.title}</T>
                </TabsTrigger>
                <TabsTrigger value="strength">
                    <T>Strength</T>
                </TabsTrigger>
                <TabsTrigger value="research">
                    <T>Research</T>
                </TabsTrigger>
            </TabsList>
            <TabsContent value="training" className="space-y-6">
                <Body>{training.intro}</Body>
                <RowList
                    rows={training.parts.map(({ title, text }) => ({ title, detail: text }))}
                />
            </TabsContent>
            <TabsContent value="strength" className="space-y-6">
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
            <TabsContent value="research">
                <Research />
            </TabsContent>
        </Tabs>
    );
};
