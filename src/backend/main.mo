import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import List "mo:core/List";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";

actor {
  type BlogPost = {
    title : Text;
    excerpt : Text;
    content : Text;
    date : Time.Time;
    category : Text;
    author : Text;
    slug : Text;
    published : Bool;
  };

  module BlogPost {
    public func compareByDate(a : BlogPost, b : BlogPost) : Order.Order {
      Int.compare(b.date, a.date);
    };
  };

  type PortfolioProject = {
    title : Text;
    description : Text;
    shortDescription : Text;
    category : Text;
    technologies : [Text];
    client : Text;
    results : Text;
    featured : Bool;
  };

  type ContactInquiry = {
    name : Text;
    email : Text;
    phone : Text;
    service : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type CareerApplication = {
    name : Text;
    email : Text;
    phone : Text;
    position : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type CaseStudy = {
    title : Text;
    industry : Text;
    challenge : Text;
    solution : Text;
    results : Text;
    technologies : [Text];
  };

  type Testimonial = {
    clientName : Text;
    company : Text;
    role : Text;
    message : Text;
    rating : Nat;
  };

  let blogPosts = Map.empty<Text, BlogPost>();
  let portfolioProjects = Map.empty<Text, PortfolioProject>();
  let contactInquiries = List.empty<ContactInquiry>();
  let careerApplications = List.empty<CareerApplication>();
  let caseStudies = Map.empty<Text, CaseStudy>();
  let testimonials = Map.empty<Text, Testimonial>();

  public shared ({ caller }) func createBlogPost(title : Text, excerpt : Text, content : Text, category : Text, author : Text, slug : Text, published : Bool) : async () {
    let blogPost : BlogPost = {
      title;
      excerpt;
      content;
      date = Time.now();
      category;
      author;
      slug;
      published;
    };
    blogPosts.add(slug, blogPost);
  };

  public shared ({ caller }) func updateBlogPost(slug : Text, title : Text, excerpt : Text, content : Text, category : Text, author : Text, published : Bool) : async () {
    switch (blogPosts.get(slug)) {
      case (?existing) {
        let updatedPost : BlogPost = {
          title;
          excerpt;
          content;
          date = existing.date;
          category;
          author;
          slug;
          published;
        };
        blogPosts.add(slug, updatedPost);
      };
      case (null) { Runtime.trap("Blog post not found") };
    };
  };

  public shared ({ caller }) func deleteBlogPost(slug : Text) : async () {
    if (blogPosts.containsKey(slug)) {
      blogPosts.remove(slug);
    } else { Runtime.trap("Blog post not found") };
  };

  public query ({ caller }) func getBlogPost(slug : Text) : async BlogPost {
    switch (blogPosts.get(slug)) {
      case (?post) { post };
      case (null) { Runtime.trap("Post not found") };
    };
  };

  public query ({ caller }) func getAllBlogPosts() : async [BlogPost] {
    blogPosts.values().toArray().sort(BlogPost.compareByDate);
  };

  public query ({ caller }) func getPublishedBlogPosts() : async [BlogPost] {
    let allPosts = blogPosts.values().toArray();
    allPosts.filter(func(post) { post.published });
  };

  public shared ({ caller }) func addPortfolioProject(title : Text, description : Text, shortDescription : Text, category : Text, technologies : [Text], client : Text, results : Text, featured : Bool) : async () {
    let project : PortfolioProject = {
      title;
      description;
      shortDescription;
      category;
      technologies;
      client;
      results;
      featured;
    };
    portfolioProjects.add(title, project);
  };

  public shared ({ caller }) func deletePortfolioProject(title : Text) : async () {
    if (portfolioProjects.containsKey(title)) {
      portfolioProjects.remove(title);
    } else { Runtime.trap("Portfolio project not found") };
  };

  public query ({ caller }) func getAllPortfolioProjects() : async [PortfolioProject] {
    portfolioProjects.values().toArray();
  };

  public shared ({ caller }) func submitContactInquiry(name : Text, email : Text, phone : Text, service : Text, message : Text) : async () {
    let inquiry : ContactInquiry = {
      name;
      email;
      phone;
      service;
      message;
      timestamp = Time.now();
    };
    contactInquiries.add(inquiry);
  };

  public query ({ caller }) func getAllContactInquiries() : async [ContactInquiry] {
    contactInquiries.toArray().reverse();
  };

  public shared ({ caller }) func submitCareerApplication(name : Text, email : Text, phone : Text, position : Text, message : Text) : async () {
    let application : CareerApplication = {
      name;
      email;
      phone;
      position;
      message;
      timestamp = Time.now();
    };
    careerApplications.add(application);
  };

  public query ({ caller }) func getAllCareerApplications() : async [CareerApplication] {
    careerApplications.toArray().reverse();
  };

  public shared ({ caller }) func addCaseStudy(title : Text, industry : Text, challenge : Text, solution : Text, results : Text, technologies : [Text]) : async () {
    let caseStudy : CaseStudy = {
      title;
      industry;
      challenge;
      solution;
      results;
      technologies;
    };
    caseStudies.add(title, caseStudy);
  };

  public shared ({ caller }) func deleteCaseStudy(title : Text) : async () {
    if (caseStudies.containsKey(title)) {
      caseStudies.remove(title);
    } else { Runtime.trap("Case study not found") };
  };

  public query ({ caller }) func getAllCaseStudies() : async [CaseStudy] {
    caseStudies.values().toArray();
  };

  public shared ({ caller }) func addTestimonial(clientName : Text, company : Text, role : Text, message : Text, rating : Nat) : async () {
    let testimonial : Testimonial = {
      clientName;
      company;
      role;
      message;
      rating;
    };
    testimonials.add(clientName, testimonial);
  };

  public shared ({ caller }) func deleteTestimonial(clientName : Text) : async () {
    if (testimonials.containsKey(clientName)) {
      testimonials.remove(clientName);
    } else { Runtime.trap("Testimonial not found") };
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };
};
