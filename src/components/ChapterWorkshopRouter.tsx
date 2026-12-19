import React from 'react';
import {
  Ch1OpportunityWorkshop,
  Ch2MindsetWorkshop,
  Ch3AgentsWorkshop,
  Ch4IdeasWorkshop,
  Ch5CoFoundersWorkshop,
  Ch6TeamWorkshop,
  Ch7ValidationWorkshop,
  Ch8ProductWorkshop,
} from './ChapterWorkshopsA';
import {
  Ch9PmfWorkshop,
  Ch10SalesWorkshop,
  Ch11DistributionWorkshop,
  Ch12EconomicsWorkshop,
  Ch13OrgWorkshop,
  Ch14HiringWorkshop,
  Ch15ScalingWorkshop,
  Ch16FlywheelsWorkshop,
} from './ChapterWorkshopsB';

export const ChapterWorkshopRouter: React.FC<{ chapterNumber: number }> = ({ chapterNumber }) => {
  switch (chapterNumber) {
    case 1: return <Ch1OpportunityWorkshop />;
    case 2: return <Ch2MindsetWorkshop />;
    case 3: return <Ch3AgentsWorkshop />;
    case 4: return <Ch4IdeasWorkshop />;
    case 5: return <Ch5CoFoundersWorkshop />;
    case 6: return <Ch6TeamWorkshop />;
    case 7: return <Ch7ValidationWorkshop />;
    case 8: return <Ch8ProductWorkshop />;
    case 9: return <Ch9PmfWorkshop />;
    case 10: return <Ch10SalesWorkshop />;
    case 11: return <Ch11DistributionWorkshop />;
    case 12: return <Ch12EconomicsWorkshop />;
    case 13: return <Ch13OrgWorkshop />;
    case 14: return <Ch14HiringWorkshop />;
    case 15: return <Ch15ScalingWorkshop />;
    case 16: return <Ch16FlywheelsWorkshop />;
    default: return <Ch1OpportunityWorkshop />;
  }
};
