import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewCategoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Category</CardTitle>
        <CardDescription>
          Fill out the form to add a new category.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Category Name</Label>
            <Input id="name" placeholder="e.g. Technology" />
          </div>
          <Button type="submit">Create Category</Button>
        </form>
      </CardContent>
    </Card>
  );
}
