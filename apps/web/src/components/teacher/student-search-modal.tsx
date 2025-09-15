'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, UserPlus, X } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  currentBatches?: string[];
}

interface StudentSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddStudent: (studentId: string) => void;
  selectedBatchId?: string;
}

export function StudentSearchModal({ isOpen, onClose, onAddStudent, selectedBatchId }: StudentSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Student[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const mockStudents: Student[] = [
    { id: '1', name: 'Rahul Sharma', email: 'rahul@example.com', phone: '9876543210', currentBatches: ['Class 9B'] },
    { id: '2', name: 'Priya Patel', email: 'priya@example.com', phone: '9876543211', currentBatches: ['Class 10A'] },
    { id: '3', name: 'Amit Kumar', email: 'amit@example.com', phone: '9876543212', currentBatches: [] },
    { id: '4', name: 'Sneha Singh', email: 'sneha@example.com', phone: '9876543213', currentBatches: ['Class 8C'] },
    { id: '5', name: 'Vikram Gupta', email: 'vikram@example.com', phone: '9876543214', currentBatches: [] },
    { id: '6', name: 'Anjali Mehta', email: 'anjali@example.com', phone: '9876543215', currentBatches: ['Class 10A'] },
    { id: '7', name: 'Rohit Verma', email: 'rohit@example.com', phone: '9876543216', currentBatches: [] },
    { id: '8', name: 'Kavya Reddy', email: 'kavya@example.com', phone: '9876543217', currentBatches: ['Class 9B'] },
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const filtered = mockStudents.filter(student =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.phone.includes(searchQuery)
      );
      setSearchResults(filtered);
      setIsSearching(false);
    }, 500);
  };

  const handleAddStudent = (studentId: string) => {
    onAddStudent(studentId);
    // Remove from search results after adding
    setSearchResults(prev => prev.filter(s => s.id !== studentId));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search and Add Students
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Search Input */}
          <div className="flex gap-2">
            <Input
              placeholder="Search by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={isSearching}>
              <Search className="h-4 w-4 mr-2" />
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">
                Search Results ({searchResults.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResults.map((student) => (
                  <Card key={student.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">{student.name}</CardTitle>
                          <CardDescription>{student.email}</CardDescription>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleAddStudent(student.id)}
                          className="ml-2"
                        >
                          <UserPlus className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          Phone: {student.phone}
                        </p>
                        {student.currentBatches && student.currentBatches.length > 0 && (
                          <div className="space-y-1">
                            <p className="text-sm font-medium">Current Batches:</p>
                            <div className="flex flex-wrap gap-1">
                              {student.currentBatches.map((batch) => (
                                <Badge key={batch} variant="secondary" className="text-xs">
                                  {batch}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {searchQuery && searchResults.length === 0 && !isSearching && (
            <div className="text-center py-8">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                No students found matching "{searchQuery}"
              </p>
            </div>
          )}

          {/* Empty State */}
          {!searchQuery && (
            <div className="text-center py-8">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Enter a name, email, or phone number to search for students
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
