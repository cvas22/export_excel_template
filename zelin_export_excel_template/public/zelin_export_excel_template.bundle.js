$(document).on("form-refresh", function (event, frm) {
    frappe.ui.form.on(frm.doctype, {
        refresh: function (frm) {
            if (frappe.model.can_print(frm.doctype) && !frm.is_new()){
                frappe.db.get_list(
                    "Excel Export Template",
                    {
                        filters: {
                            reference_doctype:frm.doctype,
                            template_file:['is','set']
                        },
                        fields: ['template_name','template_file', 'is_multi_language']
                    }            
                )
                .then((data) => {
                    if (data && data.length) {
                        let api_url = '/api/method/zelin_export_excel_template.api.export_data';
                        for (let d of data) {
                            frm.add_custom_button(__(d.template_name), function() {
                                if (d.is_multi_language){
                                    var dialog;
                                    dialog = new frappe.ui.Dialog({
                                        title: __('Select Language'),
                                        fields: [
                                            {
                                                fieldtype:"Link", 
                                                options:"Language",
                                                default: frappe.boot.lang,
                                                label:__("Language"), 
                                                reqd:1, 
                                                fieldname:"language"}			
                                        ],
                                        primary_action: function(values) {
                                            var data = values;			
                                            open_url_post(api_url, 
                                                {
                                                    doc:frm.doc, 
                                                    template_file:d.template_file,
                                                    template_name:d.template_name,
                                                    language:values.language
                                                }
                                            );
                                            dialog.hide();
                                        },
                                        primary_action_label: __('Export Excel')
                                    });
                                    dialog.show();
                                } else {                                        
                                    open_url_post(api_url, 
                                        {
                                            doc:frm.doc, 
                                            template_file:d.template_file,
                                            template_name:d.template_name,
                                        }
                                    );
                                }
                            }, __("Export Excel"))
                        }	
                    }    
                });		    
            }
        }
    });
});
			

//这个*不生效
// frappe.ui.form.on("*", {
//     refresh: function(frm) {
// 	}
// })