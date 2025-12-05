import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Trophy, Star, Zap, Clock, Shield, AlertCircle } from "lucide-react";
import { mockProviders } from "../lib/mockData";
import { Progress } from "./ui/progress";

export function ReviewQueue() {
  const reviewItems = mockProviders
    .filter(p => p.status === 'review' || p.status === 'flagged')
    .sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.reviewPriority] - priorityOrder[b.reviewPriority];
    })
    .slice(0, 10);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-4 w-4" />;
      case 'medium': return <Clock className="h-4 w-4" />;
      case 'low': return <Zap className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Gamification Dashboard */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Review Points</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">1,247</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-yellow-600">★ Rank #2</span> in team
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Reviews Completed</CardTitle>
            <Star className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">87</div>
            <p className="text-xs text-muted-foreground">
              Target: 100 • <span className="text-blue-600">87% progress</span>
            </p>
            <Progress value={87} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Accuracy Rate</CardTitle>
            <Shield className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">96.8%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">↑ 2.3%</span> from last week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>Team Leaderboard</CardTitle>
          <CardDescription>Top reviewers this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Sarah Chen', points: 1458, reviews: 102, accuracy: 97.2 },
              { name: 'You', points: 1247, reviews: 87, accuracy: 96.8, current: true },
              { name: 'Mike Johnson', points: 1183, reviews: 95, accuracy: 95.4 },
              { name: 'Emily Rodriguez', points: 1056, reviews: 78, accuracy: 98.1 }
            ].map((user, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-4 p-3 rounded-lg ${user.current ? 'bg-accent' : ''}`}
              >
                <div className="text-xl w-8 text-center">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </div>
                <Avatar>
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p>{user.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {user.reviews} reviews • {user.accuracy}% accuracy
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Trophy className="h-4 w-4 text-yellow-600" />
                  <span>{user.points}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Priority Review Queue */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Priority Review Queue</CardTitle>
              <CardDescription>Providers requiring manual verification</CardDescription>
            </div>
            <Badge variant="outline">{reviewItems.length} pending</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reviewItems.map((provider) => (
              <div 
                key={provider.id} 
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p>{provider.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {provider.specialty} • {provider.city}, {provider.state}
                      </p>
                    </div>
                    <Badge variant={getPriorityColor(provider.reviewPriority)}>
                      {getPriorityIcon(provider.reviewPriority)}
                      <span className="ml-1">{provider.reviewPriority}</span>
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Confidence: <span className={provider.confidenceScore < 70 ? 'text-red-600' : 'text-orange-600'}>
                        {provider.confidenceScore}%
                      </span>
                    </span>
                    {provider.anomalyDetected && (
                      <Badge variant="destructive" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Anomaly
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    {provider.confidenceScore < 70 && (
                      <span className="text-red-600">• Address mismatch detected</span>
                    )}
                    {provider.anomalyDetected && (
                      <span className="text-red-600">• Credential verification needed</span>
                    )}
                    {!provider.certifications && (
                      <span className="text-orange-600">• Missing certifications</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button size="sm">Review ({provider.reviewPriority === 'high' ? 15 : 10} pts)</Button>
                  <Button size="sm" variant="outline">Skip</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
