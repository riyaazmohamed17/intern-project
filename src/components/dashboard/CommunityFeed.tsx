import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, ThumbsUp, Share2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CommunityFeed = () => {
  const { toast } = useToast();
  const [newPost, setNewPost] = useState("");

  const posts = [
    {
      author: "Rajesh Kumar",
      time: "2 hours ago",
      content: "Just harvested my wheat crop. Yields are 15% higher this season thanks to the seed recommendations from AgriConnect!",
      likes: 24,
      comments: 5
    },
    {
      author: "Priya Singh",
      time: "5 hours ago",
      content: "Has anyone dealt with aphid infestation on cotton? Need urgent advice. My crop is in the flowering stage.",
      likes: 12,
      comments: 18
    },
    {
      author: "Amit Patel",
      time: "1 day ago",
      content: "Market prices for soybean looking good this week. Planning to sell 50 quintals. Anyone interested?",
      likes: 31,
      comments: 9
    }
  ];

  const handlePost = () => {
    if (newPost.trim()) {
      toast({
        title: "Post Published",
        description: "Your post has been shared with the community",
      });
      setNewPost("");
    }
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-medium border-primary/20">
        <CardHeader className="bg-gradient-primary/5">
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Farmer Community
          </CardTitle>
          <CardDescription>
            Connect, share experiences, and learn from fellow farmers
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Create Post */}
      <Card className="shadow-soft">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <Textarea
              placeholder="Share your farming experience, ask questions, or offer advice..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={3}
            />
            <div className="flex justify-end">
              <Button onClick={handlePost} className="gap-2">
                <Send className="w-4 h-4" />
                Post to Community
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Community Posts */}
      <div className="space-y-4">
        {posts.map((post, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold">{post.author}</p>
                      <p className="text-xs text-muted-foreground">{post.time}</p>
                    </div>
                  </div>
                  <p className="text-sm mb-4">{post.content}</p>
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <ThumbsUp className="w-4 h-4" />
                      {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <MessageSquare className="w-4 h-4" />
                      {post.comments}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Share2 className="w-4 h-4" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CommunityFeed;
