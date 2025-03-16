module Admin::DashboardHelper
  def sort_header(field, label, current_field, current_direction)
    new_direction = field == current_field && current_direction == "asc" ? "desc" : "asc"
    link_class = "flex items-center text-gray-500 hover:text-gray-700"

    link_to url_for(sort: field, direction: new_direction, query: params[:query]),
            class: link_class,
            data: { turbo_frame: "content" } do
      concat label
      if field == current_field
        concat " "
        if current_direction == "asc"
          concat tag.svg xmlns: "http://www.w3.org/2000/svg",
                       fill: "none",
                       viewBox: "0 0 24 24",
                       'stroke-width': "1.5",
                       stroke: "currentColor",
                       class: "w-4 h-4 ml-1" do
            concat tag.path 'stroke-linecap': "round",
                          'stroke-linejoin': "round",
                          d: "M4.5 15.75l7.5-7.5 7.5 7.5"
          end
        else
          concat tag.svg xmlns: "http://www.w3.org/2000/svg",
                       fill: "none",
                       viewBox: "0 0 24 24",
                       'stroke-width': "1.5",
                       stroke: "currentColor",
                       class: "w-4 h-4 ml-1" do
            concat tag.path 'stroke-linecap': "round",
                          'stroke-linejoin': "round",
                          d: "M19.5 8.25l-7.5 7.5-7.5-7.5"
          end
        end
      end
    end
  end
end
