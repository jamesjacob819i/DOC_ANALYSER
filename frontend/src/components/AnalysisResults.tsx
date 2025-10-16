'use client';

import { useState } from 'react';
import { 
  Brain, 
  CheckCircle, 
  AlertTriangle, 
  Users, 
  Calendar, 
  FileText, 
  Shield, 
  DollarSign,
  AlertCircle,
  Clock,
  RefreshCw,
  Upload
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface AnalysisResultsProps {
  data: {
    fileName: string;
    analysis: {
      verification?: {
        status?: string;
        confidence?: number;
        reasons?: string[];
        redFlags?: string[];
      };
      summary?: string;
      documentType?: string;
      parties?: Array<{
        name: string;
        role: string;
        type: string;
      }>;
      keyDates?: Array<{
        date: string;
        description: string;
      }>;
      keyClauses?: Record<string, string>;
      riskFactors?: string[];
      obligations?: Array<{
        party: string;
        obligation: string;
        deadline: string;
      }>;
      metadata?: {
        language?: string;
        jurisdiction?: string;
        complexity?: string;
        completeness?: string;
      };
    };
    analyzedAt: string;
    textLength: number;
  };
  onReset: () => void;
  onReanalyze: () => void;
}

export default function AnalysisResults({ data, onReset, onReanalyze }: AnalysisResultsProps) {
  const { analysis } = data;
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const isVerified = analysis.verification?.status === 'verified';
  const verificationColor = isVerified ? 'text-green-600' : 'text-red-600';
  const verificationBg = isVerified ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';

  return (
    <div className="space-y-6">
      {/* Analysis Header */}
      <Card className="bg-white border-app-purple border-2">
        <CardHeader>
          <CardTitle className="text-app-black flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-app-purple" />
              <span>AI Analysis Results</span>
            </div>
            <div className="flex space-x-2">
              <Button
                onClick={onReanalyze}
                variant="outline"
                size="sm"
                className="border-app-purple text-app-purple hover:bg-app-purple/10"
              >
                <RefreshCw className="h-4 w-4 mr-1" />
                Re-analyze
              </Button>
              <Button
                onClick={onReset}
                variant="outline"
                size="sm"
                className="border-app-pink text-app-black hover:bg-app-pink/10"
              >
                <Upload className="h-4 w-4 mr-1" />
                New Document
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm text-app-black">
            <div><strong>Document:</strong> {data.fileName}</div>
            <div><strong>Analyzed:</strong> {new Date(data.analyzedAt).toLocaleString()}</div>
            <div><strong>Type:</strong> {analysis.documentType || 'Unknown'}</div>
            <div><strong>Complexity:</strong> {analysis.metadata?.complexity || 'Unknown'}</div>
          </div>
        </CardContent>
      </Card>

      {/* Verification Status */}
      <Card className={`border-2 ${verificationBg}`}>
        <CardHeader>
          <CardTitle className={`flex items-center space-x-2 ${verificationColor}`}>
            {isVerified ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <AlertTriangle className="h-5 w-5" />
            )}
            <span>Verification Status: {isVerified ? 'Verified' : 'Not Verified'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Confidence:</span>
            <Badge variant={isVerified ? 'default' : 'destructive'}>
              {Math.round((analysis.verification?.confidence || 0) * 100)}%
            </Badge>
          </div>
          
          {analysis.verification?.reasons && analysis.verification.reasons.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Reasons:</p>
              <ul className="text-sm space-y-1">
                {analysis.verification.reasons.map((reason: string, idx: number) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-app-purple">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {analysis.verification?.redFlags && analysis.verification.redFlags.length > 0 && (
            <div className="mt-3 p-3 bg-red-100 border border-red-200 rounded">
              <p className="text-sm font-medium text-red-800 mb-2">⚠️ Red Flags:</p>
              <ul className="text-sm text-red-700 space-y-1">
                {analysis.verification.redFlags.map((flag: string, idx: number) => (
                  <li key={idx}>• {flag}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="bg-white border-app-pink border-2">
        <CardHeader>
          <CardTitle className="text-app-black flex items-center space-x-2">
            <FileText className="h-5 w-5 text-app-purple" />
            <span>Document Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-app-black leading-relaxed">
            {analysis.summary || 'No summary available'}
          </p>
        </CardContent>
      </Card>

      {/* Parties */}
      {analysis.parties && analysis.parties.length > 0 && (
        <Card className="bg-white border-app-pink border-2">
          <CardHeader>
            <CardTitle className="text-app-black flex items-center space-x-2">
              <Users className="h-5 w-5 text-app-purple" />
              <span>Parties Involved</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {analysis.parties.map((party, idx: number) => (
                <div key={idx} className="p-3 bg-app-light-yellow/50 rounded border border-app-pink/20">
                  <div className="font-medium text-app-black">{party.name}</div>
                  <div className="text-sm text-app-black/70">
                    Role: {party.role} • Type: {party.type}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Dates */}
      {analysis.keyDates && analysis.keyDates.length > 0 && (
        <Card className="bg-white border-app-pink border-2">
          <CardHeader>
            <CardTitle className="text-app-black flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-app-purple" />
              <span>Important Dates</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {analysis.keyDates.map((date, idx: number) => (
                <div key={idx} className="flex justify-between items-center p-2 bg-app-light-yellow/30 rounded">
                  <span className="text-app-black">{date.description}</span>
                  <Badge variant="outline" className="border-app-purple text-app-purple">
                    {date.date}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Clauses */}
      <Card className="bg-white border-app-pink border-2">
        <CardHeader>
          <CardTitle className="text-app-black flex items-center space-x-2">
            <Shield className="h-5 w-5 text-app-purple" />
            <span>Key Clauses</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(analysis.keyClauses || {}).map(([key, value]) => (
            <div key={key} className="border border-app-pink/20 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-app-black capitalize flex items-center space-x-2">
                  {key === 'payment' && <DollarSign className="h-4 w-4 text-app-purple" />}
                  {key === 'confidentiality' && <Shield className="h-4 w-4 text-app-purple" />}
                  {key === 'termination' && <AlertCircle className="h-4 w-4 text-app-purple" />}
                  {key === 'liability' && <AlertTriangle className="h-4 w-4 text-app-purple" />}
                  {key === 'obligations' && <Clock className="h-4 w-4 text-app-purple" />}
                  <span>{key.replace(/([A-Z])/g, ' $1').toLowerCase()}</span>
                </h4>
                <Button
                  onClick={() => toggleSection(key)}
                  variant="ghost"
                  size="sm"
                  className="text-app-purple hover:text-app-purple/80"
                >
                  {expandedSections.has(key) ? 'Less' : 'More'}
                </Button>
              </div>
              <p className={`text-app-black/80 text-sm ${
                expandedSections.has(key) ? '' : 'line-clamp-2'
              }`}>
                {value as string || 'Not specified'}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Risk Factors */}
      {analysis.riskFactors && analysis.riskFactors.length > 0 && (
        <Card className="bg-white border-red-200 border-2">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Risk Factors</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {analysis.riskFactors.map((risk: string, idx: number) => (
                <li key={idx} className="flex items-start space-x-2 text-red-700">
                  <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{risk}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Obligations */}
      {analysis.obligations && analysis.obligations.length > 0 && (
        <Card className="bg-white border-app-pink border-2">
          <CardHeader>
            <CardTitle className="text-app-black flex items-center space-x-2">
              <Clock className="h-5 w-5 text-app-purple" />
              <span>Key Obligations</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysis.obligations.map((obligation, idx: number) => (
                <div key={idx} className="p-3 bg-app-light-yellow/50 rounded border border-app-pink/20">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-app-black">{obligation.party}</span>
                    {obligation.deadline !== 'Not specified' && (
                      <Badge variant="outline" className="border-app-purple text-app-purple">
                        {obligation.deadline}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-app-black/80">{obligation.obligation}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Metadata */}
      <Card className="bg-white border-app-pink border-2">
        <CardHeader>
          <CardTitle className="text-app-black flex items-center space-x-2">
            <FileText className="h-5 w-5 text-app-purple" />
            <span>Document Metadata</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm text-app-black">
            <div><strong>Language:</strong> {analysis.metadata?.language || 'Unknown'}</div>
            <div><strong>Jurisdiction:</strong> {analysis.metadata?.jurisdiction || 'Not specified'}</div>
            <div><strong>Complexity:</strong> {analysis.metadata?.complexity || 'Unknown'}</div>
            <div><strong>Completeness:</strong> {analysis.metadata?.completeness || 'Unknown'}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}