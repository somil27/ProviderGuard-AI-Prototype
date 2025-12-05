import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Shield, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { mockProviders, Provider } from "../lib/mockData";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

export function ProviderTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

  const filteredProviders = mockProviders
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           p.npi.includes(searchTerm) ||
                           p.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .slice(0, 50); // Show first 50 for performance

  const getStatusColor = (status: Provider['status']) => {
    switch (status) {
      case 'verified': return 'default';
      case 'pending': return 'secondary';
      case 'flagged': return 'destructive';
      case 'review': return 'outline';
    }
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Provider Directory</CardTitle>
            <CardDescription>Validated and enriched provider profiles</CardDescription>
          </div>
          <Badge variant="outline">{filteredProviders.length} of {mockProviders.length}</Badge>
        </div>
        
        <div className="flex gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, NPI, or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="flagged">Flagged</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead>NPI</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProviders.map((provider) => (
                <TableRow key={provider.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div>
                        <p>{provider.name}</p>
                        {provider.anomalyDetected && (
                          <Badge variant="destructive" className="text-xs mt-1">
                            <Shield className="h-3 w-3 mr-1" />
                            Anomaly Detected
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{provider.npi}</TableCell>
                  <TableCell>{provider.specialty}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {provider.city}, {provider.state}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={getConfidenceColor(provider.confidenceScore)}>
                      {provider.confidenceScore}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(provider.status)}>
                      {provider.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedProvider(provider)}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{provider.name}</DialogTitle>
                          <DialogDescription>Provider ID: {provider.id} • NPI: {provider.npi}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Specialty</p>
                              <p>{provider.specialty}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Confidence Score</p>
                              <p className={getConfidenceColor(provider.confidenceScore)}>
                                {provider.confidenceScore}%
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-start gap-2">
                              <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                              <div>
                                <p>{provider.address}</p>
                                <p>{provider.city}, {provider.state} {provider.zip}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <p>{provider.phone}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <p>{provider.email}</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Data Sources</p>
                            <div className="flex flex-wrap gap-2">
                              {provider.dataSource.map((source, i) => (
                                <Badge key={i} variant="secondary">{source}</Badge>
                              ))}
                            </div>
                          </div>

                          {provider.certifications && (
                            <div>
                              <p className="text-sm text-muted-foreground mb-2">Certifications</p>
                              <div className="flex flex-wrap gap-2">
                                {provider.certifications.map((cert, i) => (
                                  <Badge key={i} variant="outline">{cert}</Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {provider.anomalyDetected && (
                            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Shield className="h-4 w-4 text-destructive" />
                                <p className="text-sm">Anomaly Detection Alert</p>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                ML model flagged potential data inconsistencies. Manual review recommended.
                              </p>
                            </div>
                          )}

                          <div className="flex gap-2">
                            <Button className="flex-1">Approve Changes</Button>
                            <Button variant="outline" className="flex-1">Request Update</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
