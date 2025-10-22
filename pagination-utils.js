// Pagination and Sorting Utilities for Partner Up Frontend

class PaginationUtils {
  static createPaginationControls(containerId, currentPage, totalPages, onPageChange) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '← Previous';
    prevBtn.className = 'btn btn-outline-primary me-2';
    prevBtn.disabled = currentPage <= 1;
    prevBtn.onclick = () => currentPage > 1 && onPageChange(currentPage - 1);
    container.appendChild(prevBtn);

    // Page numbers
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    for (let i = startPage; i <= endPage; i++) {
      const pageBtn = document.createElement('button');
      pageBtn.textContent = i;
      pageBtn.className = `btn ${i === currentPage ? 'btn-primary' : 'btn-outline-primary'} me-1`;
      pageBtn.onclick = () => onPageChange(i);
      container.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next →';
    nextBtn.className = 'btn btn-outline-primary ms-2';
    nextBtn.disabled = currentPage >= totalPages;
    nextBtn.onclick = () => currentPage < totalPages && onPageChange(currentPage + 1);
    container.appendChild(nextBtn);
  }

  static createSortControls(containerId, currentSort, onSortChange) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const sortOptions = [
      { value: 'createdAt', label: 'Date Created' },
      { value: 'travelTime', label: 'Travel Time' },
      { value: 'estimatedCost', label: 'Cost' },
      { value: 'status', label: 'Status' }
    ];

    const select = document.createElement('select');
    select.className = 'form-select me-2';
    select.style.width = 'auto';
    
    sortOptions.forEach(option => {
      const optionEl = document.createElement('option');
      optionEl.value = option.value;
      optionEl.textContent = option.label;
      optionEl.selected = currentSort.field === option.value;
      select.appendChild(optionEl);
    });

    const orderBtn = document.createElement('button');
    orderBtn.className = 'btn btn-outline-secondary';
    orderBtn.textContent = currentSort.order === 'desc' ? '↓ Desc' : '↑ Asc';
    
    select.onchange = () => onSortChange(select.value, currentSort.order);
    orderBtn.onclick = () => {
      const newOrder = currentSort.order === 'desc' ? 'asc' : 'desc';
      orderBtn.textContent = newOrder === 'desc' ? '↓ Desc' : '↑ Asc';
      onSortChange(currentSort.field, newOrder);
    };

    container.innerHTML = '';
    container.appendChild(select);
    container.appendChild(orderBtn);
  }

  static buildQueryString(params) {
    return Object.keys(params)
      .filter(key => params[key] !== undefined && params[key] !== null)
      .map(key => `${key}=${encodeURIComponent(params[key])}`)
      .join('&');
  }
}

// API Helper for paginated requests
class PaginatedAPI {
  constructor(baseUrl, token) {
    this.baseUrl = baseUrl;
    this.token = token;
  }

  async fetchPaginated(endpoint, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
    const offset = (page - 1) * limit;
    const queryString = PaginationUtils.buildQueryString({
      limit,
      offset,
      sortBy,
      sortOrder
    });

    const response = await fetch(`${this.baseUrl}${endpoint}?${queryString}`, {
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }

  async getTrips(page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
    return this.fetchPaginated('/api/trips', page, limit, sortBy, sortOrder);
  }

  async getActiveTrips(page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
    return this.fetchPaginated('/api/trips/active', page, limit, sortBy, sortOrder);
  }

  async getUsers(page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
    return this.fetchPaginated('/api/users', page, limit, sortBy, sortOrder);
  }
}

// Example usage in your HTML pages
function initializePaginatedTable(apiEndpoint, containerId, paginationId, sortId) {
  const api = new PaginatedAPI('http://localhost:5000', localStorage.getItem('token'));
  let currentPage = 1;
  let currentSort = { field: 'createdAt', order: 'desc' };
  const limit = 10;

  async function loadData() {
    try {
      const result = await api.fetchPaginated(apiEndpoint, currentPage, limit, currentSort.field, currentSort.order);
      
      // Update table content
      displayData(result.data, containerId);
      
      // Update pagination controls
      const totalPages = result.pagination.pages;
      PaginationUtils.createPaginationControls(paginationId, currentPage, totalPages, (page) => {
        currentPage = page;
        loadData();
      });

      // Update sort controls
      PaginationUtils.createSortControls(sortId, currentSort, (field, order) => {
        currentSort = { field, order };
        currentPage = 1; // Reset to first page when sorting
        loadData();
      });

    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  function displayData(data, containerId) {
    // This function should be implemented based on your specific data display needs
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = data.map(item => `
        <div class="card mb-2">
          <div class="card-body">
            <h6>${item.from || item.name} → ${item.to || item.email}</h6>
            <small class="text-muted">${new Date(item.createdAt).toLocaleDateString()}</small>
          </div>
        </div>
      `).join('');
    }
  }

  // Initial load
  loadData();
}