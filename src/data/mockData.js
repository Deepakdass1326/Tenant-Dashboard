// Mock data for multiple Indian organizations
export const mockData = {
  "Organization Delhi": {
    leads: [
      { id: 1, name: "Rohit Sharma", phone: "+91-98765-0101", status: "New" },
      { id: 2, name: "Ananya Verma", phone: "+91-98765-0102", status: "Contacted" },
      { id: 3, name: "Amit Kumar", phone: "+91-98765-0103", status: "New" },
      { id: 4, name: "Pooja Singh", phone: "+91-98765-0104", status: "Converted" },
      { id: 5, name: "Rahul Mehta", phone: "+91-98765-0105", status: "Contacted" },
      { id: 6, name: "Neha Gupta", phone: "+91-98765-0106", status: "New" },
      { id: 7, name: "Vikas Yadav", phone: "+91-98765-0107", status: "Converted" },
      { id: 8, name: "Sneha Kapoor", phone: "+91-98765-0108", status: "Contacted" },
    ],
    callLogs: [
      {
        id: 1,
        leadName: "Rohit Sharma",
        dateTime: "15-01-2024 10:30 AM",
        duration: "5:23",
        outcome: "Answered",
      },
      {
        id: 2,
        leadName: "Ananya Verma",
        dateTime: "15-01-2024 11:15 AM",
        duration: "12:45",
        outcome: "Answered",
      },
      {
        id: 3,
        leadName: "Amit Kumar",
        dateTime: "15-01-2024 02:20 PM",
        duration: "0:00",
        outcome: "Missed",
      },
      {
        id: 4,
        leadName: "Pooja Singh",
        dateTime: "14-01-2024 09:00 AM",
        duration: "8:30",
        outcome: "Follow-up",
      },
      {
        id: 5,
        leadName: "Rahul Mehta",
        dateTime: "14-01-2024 03:45 PM",
        duration: "15:12",
        outcome: "Answered",
      },
    ],
  },

  "Organization Mumbai": {
    leads: [
      { id: 1, name: "Karan Malhotra", phone: "+91-91234-0201", status: "New" },
      { id: 2, name: "Priya Nair", phone: "+91-91234-0202", status: "Contacted" },
      { id: 3, name: "Suresh Patil", phone: "+91-91234-0203", status: "New" },
      { id: 4, name: "Ritu Joshi", phone: "+91-91234-0204", status: "Converted" },
      { id: 5, name: "Arjun Deshmukh", phone: "+91-91234-0205", status: "New" },
      { id: 6, name: "Nikita Kulkarni", phone: "+91-91234-0206", status: "Contacted" },
      { id: 7, name: "Manish Chavan", phone: "+91-91234-0207", status: "Converted" },
    ],
    callLogs: [
      {
        id: 1,
        leadName: "Karan Malhotra",
        dateTime: "15-01-2024 08:00 AM",
        duration: "3:45",
        outcome: "Answered",
      },
      {
        id: 2,
        leadName: "Priya Nair",
        dateTime: "15-01-2024 09:30 AM",
        duration: "18:22",
        outcome: "Follow-up",
      },
      {
        id: 3,
        leadName: "Suresh Patil",
        dateTime: "15-01-2024 11:00 AM",
        duration: "0:00",
        outcome: "Missed",
      },
      {
        id: 4,
        leadName: "Ritu Joshi",
        dateTime: "14-01-2024 10:15 AM",
        duration: "25:10",
        outcome: "Answered",
      },
    ],
  },
};


export const AVAILABLE_TENANTS = ["Organization Delhi", "Organization Mumbai"];
export const AVAILABLE_ROLES = ["Admin", "Agent"];
export const LEAD_STATUSES = ["New", "Contacted", "Converted"];
export const CALL_OUTCOMES = ["Answered", "Missed", "Follow-up"];
