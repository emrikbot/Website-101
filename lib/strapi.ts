interface StrapiProject {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  category: {
    id: number;
    name: string;
  };
  location?: string;
  year?: number;
  client?: string;
  images: {
    id: number;
    url: string;
    alternativeText?: string;
  }[];
  order: number;
}

interface StrapiService {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  order: number;
}

interface StrapiCategory {
  id: number;
  name: string;
  slug: string;
}

class StrapiClient {
  private apiUrl: string;
  private apiToken: string;

  constructor(apiUrl: string, apiToken: string = '') {
    this.apiUrl = apiUrl;
    this.apiToken = apiToken;
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.apiToken) {
      headers['Authorization'] = `Bearer ${this.apiToken}`;
    }

    return headers;
  }

  async getProjects(params?: {
    category?: string;
    limit?: number;
  }): Promise<StrapiProject[]> {
    const query = new URLSearchParams();
    if (params?.category) query.append('filters[category][slug][$eq]', params.category);
    if (params?.limit) query.append('pagination[limit]', params.limit.toString());

    const response = await fetch(
      `${this.apiUrl}/api/projects?${query.toString()}`,
      {
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch projects');
    }

    const data = await response.json();
    return data.data || [];
  }

  async getProjectBySlug(slug: string): Promise<StrapiProject | null> {
    const response = await fetch(
      `${this.apiUrl}/api/projects/${slug}`,
      {
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch project');
    }

    const data = await response.json();
    return data.data || null;
  }

  async getServices(): Promise<StrapiService[]> {
    const response = await fetch(
      `${this.apiUrl}/api/services`,
      {
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch services');
    }

    const data = await response.json();
    return data.data || [];
  }

  async getServiceBySlug(slug: string): Promise<StrapiService | null> {
    const response = await fetch(
      `${this.apiUrl}/api/services/${slug}`,
      {
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch service');
    }

    const data = await response.json();
    return data.data || null;
  }

  async getCategories(): Promise<StrapiCategory[]> {
    const response = await fetch(
      `${this.apiUrl}/api/categories`,
      {
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }

    const data = await response.json();
    return data.data || [];
  }
}

// Singleton instance
const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const strapiToken = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN || '';

export const strapiClient = new StrapiClient(strapiUrl, strapiToken);

// Export for convenience
export type { StrapiProject, StrapiService, StrapiCategory };
