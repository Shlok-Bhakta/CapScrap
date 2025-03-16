import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["itemField", "newItemFields", "suggestions"]

  connect() {
    console.log("Purchase search controller connected")
    // Close suggestions when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.element.contains(e.target)) {
        this.hideSuggestions()
      }
    })
  }

  searchItems() {
    const query = this.itemFieldTarget.value.trim()
    if (!query || query.length < 2) {
      this.hideNewItemFields()
      this.hideSuggestions()
      return
    }

    const token = document.querySelector('meta[name="csrf-token"]').content
    const url = new URL('/admin/dashboard/search_items', window.location.origin)
    url.searchParams.append('query', query)

    fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-Token': token
      }
    })
    .then(response => {
      if (!response.ok) {
        return response.json().then(data => {
          throw new Error(data.error || 'Search failed')
        })
      }
      return response.json()
    })
    .then(data => {
      // Only show new item fields if no exact match is found (case insensitive)
      const hasExactMatch = data.items.some(item => 
        item.description.toLowerCase() === query.toLowerCase()
      )
      
      if (!hasExactMatch) {
        this.showNewItemFields()
      } else {
        this.hideNewItemFields()
      }

      // Show suggestions if we have any matches
      if (data.items.length > 0) {
        this.showSuggestions(data.items)
      } else {
        this.hideSuggestions()
        if (!hasExactMatch) {
          this.showNewItemFields()
        }
      }
    })
    .catch(error => {
      console.error('Error:', error)
      this.hideNewItemFields()
      this.hideSuggestions()
    })
  }

  showSuggestions(items) {
    const suggestionsList = items.map(item => `
      <div class="p-2 hover:bg-gray-100 cursor-pointer flex flex-col" data-action="click->purchase-search#selectItem">
        <div class="font-medium">${item.description}</div>
        <div class="text-sm text-gray-600">${item.location} - ${item.category}</div>
      </div>
    `).join('')

    this.suggestionsTarget.innerHTML = suggestionsList
    this.suggestionsTarget.classList.remove('hidden')
  }

  selectItem(event) {
    const itemDescription = event.currentTarget.querySelector('.font-medium').textContent
    this.itemFieldTarget.value = itemDescription.trim()
    this.hideSuggestions()
    this.hideNewItemFields()
  }

  showNewItemFields() {
    this.newItemFieldsTarget.classList.remove('hidden')
    this.newItemFieldsTarget.classList.add('flex')
  }

  hideNewItemFields() {
    this.newItemFieldsTarget.classList.add('hidden')
    this.newItemFieldsTarget.classList.remove('flex')
  }

  hideSuggestions() {
    if (this.hasSuggestionsTarget) {
      this.suggestionsTarget.classList.add('hidden')
      this.suggestionsTarget.innerHTML = ''
    }
  }
}